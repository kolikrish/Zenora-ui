import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';

// --- VONDER Categories & Data ---
const CATEGORIES: [string, string[]][] = [
  ['People', ['Partner', 'Family', 'Friends', 'Colleagues']],
  ['Conversations', ['Decisions', 'Promises', 'Follow-ups', 'Questions']],
  ['Work', ['Projects', 'Meetings', 'Ideas', 'Deadlines']],
  ['Life', ['Home', 'Travel', 'Routines', 'Health']],
  ['Interests', ['Architecture', 'Music', 'Food', 'Books', 'Sport']],
  ['Preferences', ['Places', 'Brands', 'Restaurants', 'How I like things']],
  ['Plans', ['Tomorrow', 'This week', 'Trips', 'Things to do']],
  ['Thoughts', ['Ideas', 'Observations', 'Questions', 'Things to revisit']],
  ['Goals', ['What I’m building', 'What I’m learning', 'What I want to change']]
];

const LEAF_LABELS = [
  'Dinner with friends',
  'Call Mom',
  'That hotel in Paris',
  'Morning swimming',
  'The idea from yesterday',
  'Sarah’s new job',
  'Trip in September',
  'What we decided Monday',
  'Restaurants I want to try',
  'The house project',
  'Books people recommended'
];

// Configuration constants from VONDER
const CONFIG = {
  seed: 1333,
  branches: 8,
  depth: 4,
  length: 0.65,
  edgeWidth: 1.5,
  edgeOpacity: 0.2,
  dotSize: 0.7,
  dotVar: 1.0,
  dotOpacity: 0.6,
  labelMax: 3,
  labelReach: 200,
  flowAmp: 1.3,
  flowScale: 0.15,
  flowSpeed: 0.65,
  pulse: 1.0,
  pulseSpeed: 0.14,
  pulseLength: 0.4,
  pulseGap: 0.65,
  transparent: false,
  invert: false, // false = Light mode (as shown in VONDER screenshot), true = Dark mode
  drift: true,
  dotBoost: 0.85,
  dotFade: 0.08,
  labelSmooth: 0.04,
  growWidth: 2.2,
  growLinear: 0.8,
  growOverlap: 0.55,
  tickAt: 0.1,
  sound: true,
  soundVolume: 0.15
};

const GREY_PALETTE = [0.07, 0.24, 0.4, 0.56];

// FNV-1a Hash function
function hashFnv(str: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x1000193);
  }
  return hash >>> 0;
}

// SplitMix32 PRNG
function createPrng(seedStr: string, baseSeed: number) {
  let state = hashFnv(`${baseSeed}::${seedStr}`) >>> 0;
  return function () {
    state |= 0;
    let t = Math.imul((state = (state + 0x6d2b79f5) | 0) ^ (state >>> 15), 1 | state);
    return (((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t) ^ (t >>> 14)) >>> 0) / 0x100000000;
  };
}

// Easing function (easeInOutCubic)
function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

// Shader anchor helper
function replaceShader(source: string, target: string, replacement: string): string {
  if (source.includes(target)) {
    return source.replace(target, replacement);
  }
  return source;
}

// Shaders from VONDER
const SHADER_FLOW = `
uniform vec4 uFlow;
vec3 memnetFlow( vec3 p ) {
  if ( uFlow.x <= 0.0 ) return p;
  vec3 q = p * uFlow.y;
  float t = uFlow.w;
  vec3 f = vec3(
    sin( q.y + t ) + 0.5 * sin( q.z * 1.7 - t * 0.83 ),
    sin( q.z + t * 1.13 ) + 0.5 * sin( q.x * 1.31 + t * 0.71 ),
    sin( q.x + t * 0.91 ) + 0.5 * sin( q.y * 1.53 - t * 0.61 )
  );
  return p + f * ( uFlow.x * min( length( p ) / uFlow.z, 1.0 ) );
}
`;

const SHADER_PULSE = `
uniform vec4 uPulse;
uniform float uPulseTail;
float memnetPulse( float arc, vec4 v ) {
  float tail = max( uPulseTail * v.z, 1e-3 );
  float cycle = 1.0 + uPulse.z;
  float head = fract( uPulse.y * v.w + v.x ) * cycle;
  float n = sin( arc * 21.7 + v.x * 37.0 ) + 0.6 * sin( arc * 47.3 - v.x * 19.0 );
  float d = head - arc - n * 0.012;
  float kNow = exp( - max( d, 0.0 ) / tail ) * smoothstep( -0.006, 0.002, d );
  float kPrev = exp( - max( d + cycle, 0.0 ) / tail );
  return max( kNow, kPrev ) * ( 0.72 + 0.28 * ( n * 0.5 + 0.5 ) ) * uPulse.x * v.y;
}
`;

interface MemoryNode {
  id: string;
  label: string;
  depth: number;
  parent: MemoryNode | null;
  dir: THREE.Vector3;
  children: MemoryNode[];
  colorIdx: number;
  clusterIdx: number;
  pos: THREE.Vector3;
  posD: THREE.Vector3;
  index: number;
  segStart: number;
  arcLen: number;
  baseGrey: number;
  baseOpacity: number;
  edgeBaseOpacity: number;
  rDisplay: number;
  prox: number;
  proxE: number;
  pillT: number;
  pillOn: boolean;
  tickArmed: boolean;
  dotK: number;
  readK: number;
  appear: number;
  appearStart: number;
  appearDur: number;
  growing: boolean;
  catIdx?: number;
}

export const New3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const labelsHostRef = useRef<HTMLDivElement>(null);

  // User Interactive States
  // The landing page uses a dark visual system, so start in dark mode.
  const isInverted = true;
  const isDrifting = true;
  const [seed, setSeed] = useState(CONFIG.seed);
  const [nodeCount, setNodeCount] = useState(0);

  // References to communicate with WebGL loop
  const invertValRef = useRef(isInverted ? 1 : 0);
  const driftValRef = useRef(isDrifting);
  const reseedTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvasHost = canvasHostRef.current;
    const labelsEl = labelsHostRef.current;
    if (!canvasHost || !labelsEl) return;

    let destroyed = false;
    let animId: number;

    let width = Math.max(1, canvasHost.clientWidth || canvasHost.offsetWidth || 800);
    let height = Math.max(1, canvasHost.clientHeight || canvasHost.offsetHeight || 600);

    // Audio Click (gentle haptic tick)
    let audioClick: HTMLAudioElement | null = null;
    try {
      audioClick = new Audio(
        'data:audio/wav;base64,UklGRiYFAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQIFAAD+//X/8//i/+j/6P/M/yAA9wC1Ac0BCAFjAHYAwP+7/Tf8nvxm/kP/w/5CALwEPwiEB5gDJgG6Aan/E/kv9Q34Cv0//nX8Af+IB1cNtAoYBD4B5AKzABf4G/Mb9xf9B/6u+07+uwfyDYkKcAPwABkDJgEu+B3z1vfl/V/+D/wA/rkF1ArVB2ECswAuAmoBAfxj+P36e/61/sH9xv6AAjAF4AN5Ab0A5ABhAJ7+ov22/ov/Zv+d/xQAvABMAeIASgAuAA0A8v+5/2j/p/8EAPX/3f/O/+j/NAA3AAsAFQAyAEEAKwD6/+n/5//f/97/1v/i/wMADQARABQAEQAXAA8A/f///wcADAAGAO//5f/s//D/9P/2//7/DwARAA8AGAAaABUADAD9//r//P/4//T/8f/y//P/7v/y//z/+//9/wUADAAWABsAGQAZABMABgD3/+r/6P/m/+H/5v/u//P//f8GAA4AFAASAA8ADgALAAcAAQD9//7/+//3//j/+f/6//r/+P/8/////f8AAAUACQAMAAsADQAOAAkABAD///j/9P/w/+7/8f/z//T//P8DAAkACwALAAwACgAFAAMAAAD/////+//5//z//P/8//z//f/+//7/AAADAAQABgAGAAQAAwACAAAA///+//3//f/+////AAABAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAA/////wAAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAAA//8AAAAAAAD/////AAABAAEAAAAAAAAAAAD//////////wAAAQABAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAP//AAAAAAAAAAAAAAEAAQAAAP//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAAAAAAAAAAD///////8='
      );
      audioClick.volume = CONFIG.soundVolume;
    } catch {
      audioClick = null;
    }
    let lastAudioTime = -Infinity;
    const playTickSound = () => {
      if (!audioClick) return;
      const now = performance.now();
      if (now - lastAudioTime < 70) return;
      lastAudioTime = now;
      try {
        audioClick.currentTime = 0;
        audioClick.play().catch(() => {});
      } catch {}
    };

    // 1. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setClearColor(0x000000, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    canvasHost.appendChild(renderer.domElement);

    // 2. Scene & Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.006);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 4000);
    camera.position.set(0, 12, 54);

    // 3. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.7;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minDistance = 10;
    controls.maxDistance = 220;
    controls.target.set(0, 0, 0);

    // Uniforms
    let currentInvK = invertValRef.current;
    let targetInvK = currentInvK;
    const uInvK = { value: currentInvK };
    const uFlow = { value: new THREE.Vector4(CONFIG.flowAmp, CONFIG.flowScale, 26, 0) };
    const uPulse = { value: new THREE.Vector4(CONFIG.pulse, 0, CONFIG.pulseGap, 2.5) };
    const uPulseTail = { value: CONFIG.pulseLength };

    // Line Buffers
    const MAX_SEGMENTS = 10000;
    const posBuffer = new Float32Array(MAX_SEGMENTS * 6);
    const spanBuffer = new Float32Array(MAX_SEGMENTS * 4);
    const grey0Buffer = new Float32Array(MAX_SEGMENTS * 2);
    const grey1Buffer = new Float32Array(MAX_SEGMENTS * 2);
    const pulseVarBuffer = new Float32Array(MAX_SEGMENTS * 4);
    const dynBuffer = new Float32Array(MAX_SEGMENTS * 3);

    const lineGeom = new LineSegmentsGeometry();
    lineGeom.setPositions(posBuffer);
    const posAttr = (lineGeom.attributes.instanceStart as unknown as THREE.InterleavedBufferAttribute).data;
    posAttr.setUsage(THREE.DynamicDrawUsage);

    const aSpan = new THREE.InstancedBufferAttribute(spanBuffer, 4);
    const aGrey0 = new THREE.InstancedBufferAttribute(grey0Buffer, 2);
    const aGrey1 = new THREE.InstancedBufferAttribute(grey1Buffer, 2);
    const aPulseVar = new THREE.InstancedBufferAttribute(pulseVarBuffer, 4);
    const aDyn = new THREE.InstancedBufferAttribute(dynBuffer, 3).setUsage(THREE.DynamicDrawUsage);

    lineGeom.setAttribute('aSpan', aSpan);
    lineGeom.setAttribute('aGrey0', aGrey0);
    lineGeom.setAttribute('aGrey1', aGrey1);
    lineGeom.setAttribute('aPulseVar', aPulseVar);
    lineGeom.setAttribute('aDyn', aDyn);
    lineGeom.instanceCount = 0;

    // Line Material with Custom Shaders
    const lineMat = new LineMaterial({
      color: 0xffffff,
      linewidth: CONFIG.edgeWidth,
      transparent: true,
      vertexColors: false
    });
    lineMat.resolution.set(width, height);

    lineMat.onBeforeCompile = (shader) => {
      shader.uniforms.uInvK = uInvK;
      shader.uniforms.uFlow = uFlow;
      shader.uniforms.uPulse = uPulse;
      shader.uniforms.uPulseTail = uPulseTail;

      let vs = shader.vertexShader;
      vs = replaceShader(
        vs,
        'attribute vec3 instanceColorStart;',
        `attribute vec3 instanceColorStart;
attribute vec4 aSpan;
attribute vec2 aGrey0;
attribute vec2 aGrey1;
attribute vec4 aPulseVar;
attribute vec3 aDyn;
uniform float uInvK;
varying float vGrey;
varying float vAlpha;
varying float vArc;
varying vec4 vPulseVar;
${SHADER_FLOW}
`
      );
      vs = replaceShader(
        vs,
        'vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );',
        `float growK = clamp( ( aDyn.x - aSpan.x ) / max( aSpan.y - aSpan.x, 1e-5 ), 0.0, 1.0 );
bool atStart = position.y < 0.5;
vec2 greyPair = atStart ? aGrey0 : aGrey1;
vGrey = mix( greyPair.x, greyPair.y, uInvK );
vAlpha = aDyn.y * step( 1e-5, growK );
vArc = atStart ? aSpan.z : aSpan.w;
vPulseVar = aPulseVar;
vec3 restEnd = mix( instanceStart, instanceEnd, max( growK, 1e-4 ) );
vec4 start = modelViewMatrix * vec4( memnetFlow( instanceStart ), 1.0 );
`
      );
      vs = replaceShader(
        vs,
        'vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );',
        'vec4 end = modelViewMatrix * vec4( memnetFlow( restEnd ), 1.0 );'
      );
      vs = replaceShader(vs, 'offset *= linewidth;', 'offset *= linewidth * aDyn.z;');
      shader.vertexShader = vs;

      let fs = shader.fragmentShader;
      fs = replaceShader(
        fs,
        'varying float vLineDistance;',
        `varying float vLineDistance;
varying float vGrey;
varying float vAlpha;
varying float vArc;
varying vec4 vPulseVar;
uniform float uInvK;
${SHADER_PULSE}
`
      );
      fs = replaceShader(
        fs,
        'float alpha = opacity;',
        `float pulseK = memnetPulse( vArc, vPulseVar );
float alpha = opacity * vAlpha * ( 1.0 + pulseK * uPulse.w );
`
      );
      fs = replaceShader(
        fs,
        'vec4 diffuseColor = vec4( diffuse, alpha );',
        'vec4 diffuseColor = vec4( vec3( mix( vGrey, uInvK, clamp( pulseK, 0.0, 1.0 ) ) ), alpha );'
      );
      shader.fragmentShader = fs;
    };
    lineMat.customProgramCacheKey = () => 'vonder-line-mat';

    const lineMesh = new LineSegments2(lineGeom, lineMat);
    lineMesh.frustumCulled = false;
    lineMesh.renderOrder = 1;
    scene.add(lineMesh);

    // Instanced Nodes (Dots)
    const MAX_NODES = 2000;
    const dotGeom = new THREE.SphereGeometry(1, 16, 16);
    const dotAttrArr = new Float32Array(MAX_NODES * 3);
    const dotPulseArr = new Float32Array(MAX_NODES * 4);
    const dotAttr = new THREE.InstancedBufferAttribute(dotAttrArr, 3).setUsage(THREE.DynamicDrawUsage);
    const dotPulseAttr = new THREE.InstancedBufferAttribute(dotPulseArr, 4);

    dotGeom.setAttribute('aDot', dotAttr);
    dotGeom.setAttribute('aPulseVar', dotPulseAttr);

    const dotMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      depthWrite: true,
      depthTest: true
    });

    dotMat.onBeforeCompile = (shader) => {
      shader.uniforms.uInvK = uInvK;
      shader.uniforms.uPulse = uPulse;
      shader.uniforms.uPulseTail = uPulseTail;

      shader.vertexShader = replaceShader(
        shader.vertexShader,
        '#include <common>',
        `#include <common>
attribute vec3 aDot;
attribute vec4 aPulseVar;
uniform float uInvK;
varying float vDotGrey;
varying float vDotAlpha;
${SHADER_PULSE}
`
      );
      shader.vertexShader = replaceShader(
        shader.vertexShader,
        '#include <begin_vertex>',
        `#include <begin_vertex>
float dotPulse = memnetPulse( aDot.z, aPulseVar );
vDotGrey = mix( mix( aDot.x, 1.0 - aDot.x, uInvK ), uInvK, clamp( dotPulse, 0.0, 1.0 ) );
vDotAlpha = aDot.y * ( 1.0 + dotPulse * uPulse.w );
`
      );
      shader.fragmentShader = replaceShader(
        shader.fragmentShader,
        '#include <common>',
        `#include <common>
varying float vDotGrey;
varying float vDotAlpha;
`
      );
      shader.fragmentShader = replaceShader(
        shader.fragmentShader,
        'vec4 diffuseColor = vec4( diffuse, opacity );',
        'vec4 diffuseColor = vec4( vec3( vDotGrey ), opacity * vDotAlpha );'
      );
    };
    dotMat.customProgramCacheKey = () => 'vonder-dot-mat';

    const dotMesh = new THREE.InstancedMesh(dotGeom, dotMat, MAX_NODES);
    dotMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    dotMesh.frustumCulled = false;
    dotMesh.renderOrder = 0;
    dotMesh.count = 0;
    scene.add(dotMesh);

    const dotMatrixArr = dotMesh.instanceMatrix.array;

    // HTML Floating Pill Labels
    interface PillEl extends HTMLDivElement {
      _nid: string;
      _txt: HTMLSpanElement;
      _num: HTMLSpanElement;
      _shown: boolean;
      _x: number;
      _y: number;
      _sx: number;
      _sy: number;
      _k: number;
      _s: number;
      _o: number;
    }

    labelsEl.innerHTML = '';
    const hoverPillPool: PillEl[] = [];
    for (let i = 0; i < 32; i++) {
      const el = document.createElement('div') as PillEl;
      el.className =
        'absolute pointer-events-none select-none inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase transition-shadow duration-200 border shadow-sm backdrop-blur-md';
      el.style.display = 'none';
      el.style.transformOrigin = 'center bottom';
      el.style.willChange = 'transform, opacity';
      el.innerHTML = `
        <span class="bullet w-1.5 h-1.5 rounded-full flex-shrink-0"></span>
        <span class="txt tracking-wide"></span>
        <span class="num opacity-40 text-[8px] font-mono ml-0.5"></span>
      `;
      el._nid = '';
      el._txt = el.querySelector('.txt') as HTMLSpanElement;
      el._num = el.querySelector('.num') as HTMLSpanElement;
      el._shown = false;
      el._x = NaN;
      el._y = NaN;
      el._sx = NaN;
      el._sy = NaN;
      el._k = -1;
      el._s = -1;
      el._o = -1;
      labelsEl.appendChild(el);
      hoverPillPool.push(el);
    }

    // Wandering Ambient Pill
    const wanderingPill = document.createElement('div') as PillEl;
    wanderingPill.className =
      'absolute pointer-events-none select-none inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border shadow-sm backdrop-blur-md transition-shadow duration-200';
    wanderingPill.style.display = 'none';
    wanderingPill.style.transformOrigin = 'center bottom';
    wanderingPill.style.willChange = 'transform, opacity';
    wanderingPill.innerHTML = `
      <span class="bullet w-1.5 h-1.5 rounded-full flex-shrink-0"></span>
      <span class="txt tracking-wide"></span>
    `;
    const wanderingTxt = wanderingPill.querySelector('.txt') as HTMLSpanElement;
    labelsEl.appendChild(wanderingPill);

    // Apply color palette styles to pills based on light/dark mode
    const applyPillTheme = (dark: boolean) => {
      const bg = dark ? 'bg-[#18181b]/95' : 'bg-white/95';
      const border = dark ? 'border-neutral-700/80' : 'border-neutral-200/90';
      const text = dark ? 'text-neutral-100' : 'text-neutral-900';
      const bulletBg = dark ? 'bg-neutral-300' : 'bg-neutral-800';

      const updateEl = (el: PillEl) => {
        el.className = `absolute pointer-events-none select-none inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border shadow-sm backdrop-blur-md ${bg} ${border} ${text}`;
        const b = el.querySelector('.bullet') as HTMLElement;
        if (b) b.className = `bullet w-1.5 h-1.5 rounded-full flex-shrink-0 ${bulletBg}`;
      };

      hoverPillPool.forEach(updateEl);
      updateEl(wanderingPill);
    };

    applyPillTheme(isInverted);

    // Tree Simulation State
    let nodes: MemoryNode[] = [];
    let segCount = 0;
    const upVector = new THREE.Vector3(0, 1, 0);
    const tempVec = new THREE.Vector3();
    const camDir = new THREE.Vector3();
    const nodeToCam = new THREE.Vector3();
    const offsetVec = new THREE.Vector3();
    const viewProjMat = new THREE.Matrix4();

    // 2D Projection and Mouse Arrays
    const screenX = new Float32Array(MAX_NODES);
    const screenY = new Float32Array(MAX_NODES);
    const depthArr = new Float32Array(MAX_NODES);
    const distArr = new Float32Array(MAX_NODES);
    const inFrontArr = new Uint8Array(MAX_NODES);

    const pointer = { x: -1, y: -1, inside: false };
    const driftState = { speed: 0.055, ramp: 1.0, impulseStart: -Infinity };

    // Function to calculate pulse vector for a cluster
    const getPulseVector = (clusterIdx: number, baseSeed: number) => {
      const rng = createPrng(`pulse.${clusterIdx}`, baseSeed);
      return [rng(), 0.45 + 1.1 * rng(), 0.15 + 0.45 * rng(), 0.45 + 1.75 * rng()];
    };

    // Tree Construction
    const buildTree = (currentSeed: number) => {
      nodes = [];
      segCount = 0;

      const createNode = (data: {
        id: string;
        label: string;
        depth: number;
        parent: MemoryNode | null;
        position: THREE.Vector3;
        dir?: THREE.Vector3;
        pts?: THREE.Vector3[];
      }): MemoryNode => {
        const colorIdx = hashFnv(data.id) % 1000;
        const clusterIdx = !data.parent || data.depth <= 1 ? colorIdx : data.parent.clusterIdx;
        const index = nodes.length;

        const node: MemoryNode = {
          id: data.id,
          label: data.label,
          depth: data.depth,
          parent: data.parent,
          dir: data.dir || new THREE.Vector3(0, 1, 0),
          children: [],
          colorIdx,
          clusterIdx,
          pos: data.position.clone(),
          posD: data.position.clone(),
          index,
          segStart: -1,
          arcLen: 0,
          baseGrey: GREY_PALETTE[clusterIdx % GREY_PALETTE.length],
          baseOpacity: 1,
          edgeBaseOpacity: 0,
          rDisplay: 0.075,
          prox: 0,
          proxE: 0,
          pillT: 0,
          pillOn: false,
          tickArmed: false,
          dotK: 0,
          readK: 1,
          appear: 0,
          appearStart: 0,
          appearDur: 640,
          growing: true
        };
        nodes.push(node);

        // Instance Matrix
        const mIdx = 16 * index;
        dotMatrixArr[mIdx] = 1e-4;
        dotMatrixArr[mIdx + 5] = 1e-4;
        dotMatrixArr[mIdx + 10] = 1e-4;
        dotMatrixArr[mIdx + 12] = data.position.x;
        dotMatrixArr[mIdx + 13] = data.position.y;
        dotMatrixArr[mIdx + 14] = data.position.z;
        dotMatrixArr[mIdx + 15] = 1;

        // Base attributes
        const aIdx = 3 * index;
        dotAttrArr[aIdx] = node.baseGrey;
        dotAttrArr[aIdx + 1] = 0;
        dotAttrArr[aIdx + 2] = 0;

        const pVec = getPulseVector(clusterIdx, currentSeed);
        const pIdx = 4 * index;
        dotPulseArr[pIdx] = pVec[0];
        dotPulseArr[pIdx + 1] = pVec[1];
        dotPulseArr[pIdx + 2] = pVec[2];
        dotPulseArr[pIdx + 3] = pVec[3];

        // Segments between parent and this node
        if (data.parent && data.pts && segCount + data.pts.length - 1 <= MAX_SEGMENTS) {
          node.segStart = segCount;
          const subPts = data.pts;
          const n = subPts.length;
          const r = n - 1;
          const parentGrey = data.parent.baseGrey;
          const selfGrey = node.baseGrey;

          const hArr = new Float32Array(n);
          const xArr = new Float32Array(n);
          for (let i = 0; i < n; i++) {
            const t = r <= 0 ? 0 : i / r;
            const a = 1 - THREE.MathUtils.smoothstep(t, 0, 0.5);
            const nStep = THREE.MathUtils.smoothstep(t, 0.5, 1);
            const mid = Math.max(0, 1 - a - nStep);
            hArr[i] = 0.08 * mid + parentGrey * a + selfGrey * nStep;
            xArr[i] = mid + (1 - parentGrey) * a + (1 - selfGrey) * nStep;
          }

          const yArr = new Float32Array(n);
          yArr[0] = data.parent.arcLen;
          for (let i = 1; i < n; i++) {
            yArr[i] = yArr[i - 1] + subPts[i].distanceTo(subPts[i - 1]);
          }
          node.arcLen = yArr[n - 1];

          const pVecSub = getPulseVector(node.clusterIdx, currentSeed);
          for (let i = 0; i < r; i++) {
            const segIdx = node.segStart + i;
            const p0 = subPts[i];
            const p1 = subPts[i + 1];

            const pIdx6 = 6 * segIdx;
            posBuffer[pIdx6] = p0.x;
            posBuffer[pIdx6 + 1] = p0.y;
            posBuffer[pIdx6 + 2] = p0.z;
            posBuffer[pIdx6 + 3] = p1.x;
            posBuffer[pIdx6 + 4] = p1.y;
            posBuffer[pIdx6 + 5] = p1.z;

            const spIdx = 4 * segIdx;
            spanBuffer[spIdx] = i / r;
            spanBuffer[spIdx + 1] = (i + 1) / r;
            spanBuffer[spIdx + 2] = yArr[i];
            spanBuffer[spIdx + 3] = yArr[i + 1];

            const g0Idx = 2 * segIdx;
            grey0Buffer[g0Idx] = hArr[i];
            grey0Buffer[g0Idx + 1] = xArr[i];

            const g1Idx = 2 * segIdx;
            grey1Buffer[g1Idx] = hArr[i + 1];
            grey1Buffer[g1Idx + 1] = xArr[i + 1];

            const pvIdx = 4 * segIdx;
            pulseVarBuffer[pvIdx] = pVecSub[0];
            pulseVarBuffer[pvIdx + 1] = pVecSub[1];
            pulseVarBuffer[pvIdx + 2] = pVecSub[2];
            pulseVarBuffer[pvIdx + 3] = pVecSub[3];

            const dyIdx = 3 * segIdx;
            dynBuffer[dyIdx] = 0;
            dynBuffer[dyIdx + 1] = 0;
            dynBuffer[dyIdx + 2] = 1;
          }
          segCount += r;
        }

        return node;
      };

      // 1. Root Node
      const root = createNode({
        id: 'root',
        label: 'Central Memory',
        depth: 0,
        parent: null,
        position: new THREE.Vector3(0, 0, 0),
        dir: new THREE.Vector3(0, 1, 0)
      });

      const now = performance.now();
      root.appearStart = now;
      root.appearDur = 560;
      root.growing = true;

      let queue: MemoryNode[] = [root];
      while (queue.length > 0) {
        const nextQueue: MemoryNode[] = [];
        for (const parentNode of queue) {
          const rng = createPrng(parentNode.id, currentSeed);

          // Compute number of branches
          let branchCount = 0;
          if (parentNode.depth < CONFIG.depth) {
            if (parentNode.depth === 0) {
              branchCount = CONFIG.branches;
            } else if (parentNode.depth === 1) {
              branchCount = 2 + Math.floor(2 * rng());
            } else {
              const depthRatio = parentNode.depth / CONFIG.depth;
              const maxB = Math.max(1, Math.round(3 - 2 * depthRatio));
              branchCount = 1 + Math.floor(rng() * maxB);
              if (rng() < 0.45 * depthRatio * depthRatio) branchCount = 0;
            }
          }

          if (branchCount === 0 || nodes.length + branchCount > MAX_NODES) continue;

          // Branch vectors
          const pDir = parentNode.dir.clone().normalize();
          const perp = Math.abs(pDir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
          const right = new THREE.Vector3().crossVectors(pDir, perp).normalize();
          const fwd = new THREE.Vector3().crossVectors(pDir, right).normalize();
          const coneAngle = parentNode.depth === 0 ? Math.PI : 0.85;

          const branchDirs: THREE.Vector3[] = [];
          for (let b = 0; b < branchCount; b++) {
            let dir: THREE.Vector3;
            if (parentNode.depth === 0) {
              const e = b + 0.5;
              const phi = Math.acos(1 - (2 * e) / branchCount);
              const theta = Math.PI * (1 + Math.sqrt(5)) * e;
              dir = new THREE.Vector3(
                Math.sin(phi) * Math.cos(theta),
                0.85 * Math.cos(phi),
                Math.sin(phi) * Math.sin(theta)
              ).normalize();
              dir.x += (rng() - 0.5) * 0.5;
              dir.y += (rng() - 0.5) * 0.5;
              dir.z += (rng() - 0.5) * 0.5;
              dir.normalize();
            } else {
              const ang = coneAngle * (0.35 + 0.65 * rng());
              const azi = rng() * Math.PI * 2;
              dir = pDir
                .clone()
                .multiplyScalar(Math.cos(ang))
                .add(right.clone().multiplyScalar(Math.sin(ang) * Math.cos(azi)))
                .add(fwd.clone().multiplyScalar(Math.sin(ang) * Math.sin(azi)))
                .normalize();
            }
            branchDirs.push(dir);
          }

          // Generate organic curves with 5 subsegments (6 points)
          branchDirs.forEach((bDir, bIdx) => {
            const segLen = 7.5 * CONFIG.length * (0.8 + 0.4 * rng());
            const stepLen = segLen / 5;
            let curPos = parentNode.pos.clone();
            let curDir = bDir.clone().normalize();
            const curveNormal = new THREE.Vector3()
              .crossVectors(
                curDir,
                Math.abs(curDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0)
              )
              .normalize();
            const amp = 0.1 + 0.12 * rng();
            const freq = rng() < 0.35 ? 2 : 1;
            const phase = rng() * Math.PI;

            const pts = [curPos.clone()];
            for (let s = 0; s < 5; s++) {
              const wobble = Math.sin(phase + (s / 5) * Math.PI * freq) * amp;
              curDir = curDir.add(curveNormal.clone().multiplyScalar(wobble)).normalize();
              curPos = curPos.clone().add(curDir.clone().multiplyScalar(stepLen));
              pts.push(curPos.clone());
            }

            const childId = `${parentNode.id}.${bIdx}`;
            const childDepth = parentNode.depth + 1;
            const catIndex = parentNode.depth === 0 ? bIdx % CATEGORIES.length : parentNode.catIdx ?? 0;
            const sRng = createPrng(childId, currentSeed)();
            let label = LEAF_LABELS[Math.floor(sRng * LEAF_LABELS.length)];

            if (childDepth === 1) {
              label = CATEGORIES[catIndex][0];
            } else if (childDepth === 2) {
              const subItems = CATEGORIES[catIndex][1];
              label = subItems[Math.floor(sRng * subItems.length)];
            }

            const child = createNode({
              id: childId,
              label,
              depth: childDepth,
              parent: parentNode,
              position: curPos,
              dir: curDir,
              pts
            });
            child.catIdx = catIndex;
            parentNode.children.push(child);
          });
        }

        for (const pNode of queue) {
          pNode.children.forEach((cNode, cIdx) => {
            cNode.appearStart = pNode.appearStart + pNode.appearDur * CONFIG.growOverlap + 10 * cIdx;
            cNode.appearDur = 520 + 200 * createPrng(cNode.id, currentSeed)();
            nextQueue.push(cNode);
          });
        }
        queue = nextQueue;
      }

      // Base opacity based on radial distance
      for (const node of nodes) {
        const dist = node.pos.length();
        const kDist = THREE.MathUtils.clamp((dist - 6) / 90, 0, 1);
        const op = THREE.MathUtils.lerp(1, 0.6, kDist);
        node.baseOpacity = op;
        node.edgeBaseOpacity = op;
      }

      // Normalize arc length for pulse synchronization
      let maxArc = 0;
      for (const node of nodes) {
        if (node.arcLen > maxArc) maxArc = node.arcLen;
      }
      const invArc = maxArc > 0 ? 1 / maxArc : 0;
      for (let s = 0; s < segCount; s++) {
        spanBuffer[4 * s + 2] *= invArc;
        spanBuffer[4 * s + 3] *= invArc;
      }
      for (const node of nodes) {
        dotAttrArr[3 * node.index + 2] = node.arcLen * invArc;
      }

      // Update mesh counts and buffers
      dotMesh.count = nodes.length;
      lineGeom.instanceCount = segCount;

      posAttr.clearUpdateRanges();
      posAttr.addUpdateRange(0, 6 * segCount);
      posAttr.needsUpdate = true;

      aSpan.clearUpdateRanges();
      aSpan.addUpdateRange(0, 4 * segCount);
      aSpan.needsUpdate = true;

      aGrey0.clearUpdateRanges();
      aGrey0.addUpdateRange(0, 2 * segCount);
      aGrey0.needsUpdate = true;

      aGrey1.clearUpdateRanges();
      aGrey1.addUpdateRange(0, 2 * segCount);
      aGrey1.needsUpdate = true;

      aPulseVar.clearUpdateRanges();
      aPulseVar.addUpdateRange(0, 4 * segCount);
      aPulseVar.needsUpdate = true;

      aDyn.clearUpdateRanges();
      aDyn.addUpdateRange(0, 3 * segCount);
      aDyn.needsUpdate = true;

      dotAttr.clearUpdateRanges();
      dotAttr.addUpdateRange(0, 3 * nodes.length);
      dotAttr.needsUpdate = true;

      dotPulseAttr.clearUpdateRanges();
      dotPulseAttr.addUpdateRange(0, 4 * nodes.length);
      dotPulseAttr.needsUpdate = true;

      driftState.impulseStart = now;
      driftState.ramp = driftValRef.current ? 1 : 0;

      setNodeCount(nodes.length);
    };

    buildTree(seed);
    reseedTriggerRef.current = () => {
      const nextSeed = Math.floor(Math.random() * 900000) + 10000;
      setSeed(nextSeed);
      buildTree(nextSeed);
    };

    // Pointer Events
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside =
        e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    };

    const onPointerLeave = () => {
      pointer.inside = false;
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    // Resize Handler
    const onResize = () => {
      if (!canvasHost) return;
      width = Math.max(1, canvasHost.clientWidth || canvasHost.offsetWidth || 800);
      height = Math.max(1, canvasHost.clientHeight || canvasHost.offsetHeight || 600);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      lineMat.resolution.set(width, height);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(canvasHost);

    // Wandering label timer & target
    let wanderingTarget: MemoryNode | null = null;
    let wanderingTimer = 2.0;
    let wanderingActive = false;
    let wanderingProgress = 0;
    let wanderingSmoothedX = NaN;
    let wanderingSmoothedY = NaN;

    // Animation Loop
    let lastTime = performance.now();
    let flowTime = 0;
    let pulseTime = 0;

    const animate = (currentTime: number) => {
      if (destroyed) return;
      animId = requestAnimationFrame(animate);

      const dt = Math.max(0, Math.min(0.05, (currentTime - lastTime) / 1000));
      lastTime = currentTime;

      // 1. Theme Color Interpolation (Light / Dark)
      targetInvK = invertValRef.current;
      if (Math.abs(currentInvK - targetInvK) > 0.001) {
        currentInvK += (targetInvK - currentInvK) * Math.min(1, dt * 6);
        uInvK.value = easeInOutCubic(currentInvK);

        const bgColor = THREE.MathUtils.lerp(1, 0, currentInvK);
        scene.background = new THREE.Color(bgColor, bgColor, bgColor);
        renderer.setClearColor(scene.background, 1);
        if (scene.fog) (scene.fog as THREE.FogExp2).color.copy(scene.background);
      }

      // 2. Camera Drift
      driftState.ramp += ((driftValRef.current ? 1 : 0) - driftState.ramp) * Math.min(1, 1.4 * dt);
      const impulseFraction = (currentTime - driftState.impulseStart) / 2500;
      const impulseMultiplier =
        impulseFraction <= 0 ? 4.5 : impulseFraction >= 1 ? 1 : 1 + 3.5 * (1 - easeInOutCubic(impulseFraction));
      const driftAngle = driftState.speed * driftState.ramp * impulseMultiplier * dt;
      if (driftAngle !== 0) {
        offsetVec.subVectors(camera.position, controls.target).applyAxisAngle(upVector, driftAngle);
        camera.position.copy(controls.target).add(offsetVec);
      }
      controls.update();

      // 3. Harmonic Flow & Traveling Pulse
      flowTime += dt * CONFIG.flowSpeed;
      pulseTime += dt * CONFIG.pulseSpeed;
      uFlow.value.set(CONFIG.flowAmp, CONFIG.flowScale, 26, flowTime);
      uPulse.value.set(CONFIG.pulse, pulseTime, CONFIG.pulseGap, 2.5);
      uPulseTail.value = CONFIG.pulseLength;

      // Displace node coordinates on CPU for screen projection
      for (const node of nodes) {
        const amp = uFlow.value.x;
        if (amp <= 0) {
          node.posD.copy(node.pos);
        } else {
          const scale = uFlow.value.y;
          const t = uFlow.value.w;
          const rx = node.pos.x * scale;
          const ry = node.pos.y * scale;
          const rz = node.pos.z * scale;
          const fx = Math.sin(ry + t) + 0.5 * Math.sin(1.7 * rz - 0.83 * t);
          const fy = Math.sin(rz + 1.13 * t) + 0.5 * Math.sin(1.31 * rx + 0.71 * t);
          const fz = Math.sin(rx + 0.91 * t) + 0.5 * Math.sin(1.53 * ry - 0.61 * t);
          const u = amp * Math.min(node.pos.length() / uFlow.value.z, 1.0);
          node.posD.set(node.pos.x + fx * u, node.pos.y + fy * u, node.pos.z + fz * u);
        }
      }

      // 4. Project coordinates to 2D
      camera.updateMatrixWorld();
      camera.getWorldDirection(camDir);
      viewProjMat.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);

      const mX = pointer.x;
      const mY = pointer.y;

      for (const node of nodes) {
        const idx = node.index;
        nodeToCam.subVectors(node.posD, camera.position);
        const inFront = nodeToCam.dot(camDir) > 0;
        inFrontArr[idx] = inFront ? 1 : 0;
        tempVec.copy(node.posD).applyMatrix4(viewProjMat);
        const sx = (0.5 * tempVec.x + 0.5) * width;
        const sy = (-0.5 * tempVec.y + 0.5) * height;
        screenX[idx] = sx;
        screenY[idx] = sy;
        depthArr[idx] = tempVec.z;
        distArr[idx] = inFront ? Math.hypot(sx - mX, sy - mY) : Infinity;
      }

      // 5. Detect Hovered Node
      let hoveredNode: MemoryNode | null = null;
      if (pointer.inside) {
        let minDist = Infinity;
        for (const node of nodes) {
          const idx = node.index;
          if (!inFrontArr[idx]) continue;
          const d = distArr[idx];
          if (d >= 130) continue;
          const cost = d + 40 * depthArr[idx];
          if (cost < minDist) {
            minDist = cost;
            hoveredNode = node;
          }
        }
      }

      // 6. Update Growth, Dot Radii & Line Segments
      let matrixNeedsUpdate = false;
      let dotAttrNeedsUpdate = false;
      let dynAttrNeedsUpdate = false;

      const rate = Math.min(1, 5 * dt);

      for (const node of nodes) {
        const idx = node.index;
        node.rDisplay += (CONFIG.dotSize * 0.075 - node.rDisplay) * rate;

        let proxTarget = 0;
        if (pointer.inside && inFrontArr[idx]) {
          proxTarget = easeInOutCubic(
            THREE.MathUtils.clamp((CONFIG.labelReach - distArr[idx]) / (0.8 * CONFIG.labelReach), 0, 1)
          );
        }
        node.prox = proxTarget;
        node.proxE += (proxTarget - node.proxE) * Math.min(1, dt * 4);
        node.pillT = THREE.MathUtils.clamp(node.pillT + (node.pillOn ? dt : -dt) / 0.5, 0, 1);

        const pillEase = easeInOutCubic(node.pillT);
        if (pillEase >= CONFIG.tickAt) {
          if (!node.tickArmed) {
            node.tickArmed = true;
            if (CONFIG.sound) playTickSound();
          }
        } else if (pillEase < 0.5 * CONFIG.tickAt) {
          node.tickArmed = false;
        }

        node.dotK = THREE.MathUtils.clamp(node.dotK + (node.pillOn ? dt : -dt) / CONFIG.dotFade, 0, 1);
        node.pillOn = false;

        const baseDim = 0.25 * (1 - 0.5 * currentInvK);
        const readTarget = hoveredNode ? baseDim + (1 - baseDim) * proxTarget : 1;
        node.readK += (readTarget - node.readK) * Math.min(1, 3.75 * dt);

        if (node.growing) {
          const tGrow = THREE.MathUtils.clamp((currentTime - node.appearStart) / node.appearDur, 0, 1);
          node.appear = tGrow;
          if (tGrow >= 1) {
            node.appear = 1;
            node.growing = false;
          }
        }

        const appearEase = 1 - Math.pow(1 - node.appear, 3);
        const dotEase = easeInOutCubic(node.dotK);
        const dotScale = 1 + CONFIG.dotBoost * dotEase;
        const curRadius = Math.max(1e-4, node.rDisplay * appearEase * dotScale);
        const mIdx = 16 * idx;

        if (
          Math.abs(dotMatrixArr[mIdx] - curRadius) > 1e-6 ||
          dotMatrixArr[mIdx + 12] !== node.posD.x ||
          dotMatrixArr[mIdx + 13] !== node.posD.y ||
          dotMatrixArr[mIdx + 14] !== node.posD.z
        ) {
          dotMatrixArr[mIdx] = curRadius;
          dotMatrixArr[mIdx + 5] = curRadius;
          dotMatrixArr[mIdx + 10] = curRadius;
          dotMatrixArr[mIdx + 12] = node.posD.x;
          dotMatrixArr[mIdx + 13] = node.posD.y;
          dotMatrixArr[mIdx + 14] = node.posD.z;
          matrixNeedsUpdate = true;
        }

        let dotAlpha = node.baseOpacity * CONFIG.dotOpacity * (0.15 + 0.85 * appearEase) * node.readK;
        dotAlpha += (1 - dotAlpha) * dotEase;
        const aIdx = 3 * idx + 1;
        if (dotAttrArr[aIdx] !== dotAlpha) {
          dotAttrArr[aIdx] = dotAlpha;
          dotAttrNeedsUpdate = true;
        }

        // Subsegment lines animation
        if (node.segStart >= 0) {
          const lineProg = node.growing ? appearEase + (node.appear - appearEase) * CONFIG.growLinear : 1;
          const lineAlpha = node.edgeBaseOpacity * CONFIG.edgeOpacity * appearEase * node.readK;
          const lineWidth = node.growing ? CONFIG.growWidth - (CONFIG.growWidth - 1) * appearEase : 1;

          const baseDynIdx = 3 * node.segStart;
          if (
            dynBuffer[baseDynIdx] !== lineProg ||
            dynBuffer[baseDynIdx + 1] !== lineAlpha ||
            dynBuffer[baseDynIdx + 2] !== lineWidth
          ) {
            for (let s = 0; s < 5; s++) {
              const dIdx = 3 * (node.segStart + s);
              dynBuffer[dIdx] = lineProg;
              dynBuffer[dIdx + 1] = lineAlpha;
              dynBuffer[dIdx + 2] = lineWidth;
            }
            dynAttrNeedsUpdate = true;
          }
        }
      }

      if (matrixNeedsUpdate) {
        dotMesh.instanceMatrix.clearUpdateRanges();
        dotMesh.instanceMatrix.addUpdateRange(0, 16 * nodes.length);
        dotMesh.instanceMatrix.needsUpdate = true;
      }
      if (dotAttrNeedsUpdate) {
        dotAttr.clearUpdateRanges();
        dotAttr.addUpdateRange(0, 3 * nodes.length);
        dotAttr.needsUpdate = true;
      }
      if (dynAttrNeedsUpdate) {
        aDyn.clearUpdateRanges();
        aDyn.addUpdateRange(0, 3 * segCount);
        aDyn.needsUpdate = true;
      }

      // 7. Update Interactive Hover Pills
      const activeCandidates: MemoryNode[] = [];
      for (const node of nodes) {
        if (node.appear > 0.4 && (node.prox > 0.05 || node.pillT > 0.001) && depthArr[node.index] <= 1) {
          activeCandidates.push(node);
        }
      }
      activeCandidates.sort((a, b) => distArr[a.index] - distArr[b.index]);

      const placedBoxes: { x: number; y: number; w: number; h: number }[] = [];
      let placedCount = 0;
      for (const node of activeCandidates) {
        if (placedCount >= CONFIG.labelMax) break;
        if (node.prox <= 0.05) continue;

        const scale = 0.7 + 0.5 * node.proxE;
        const pillW = (6 * node.label.length + 40) * scale;
        const pillH = 26 * scale;
        const pillX = screenX[node.index] - pillW / 2;
        const pillY = screenY[node.index] - 10 - pillH;

        let overlap = false;
        for (const box of placedBoxes) {
          if (!(pillX + pillW < box.x || pillX > box.x + box.w || pillY + pillH < box.y || pillY > box.y + box.h)) {
            overlap = true;
            break;
          }
        }
        if (!overlap) {
          placedBoxes.push({ x: pillX, y: pillY, w: pillW, h: pillH });
          node.pillOn = true;
          placedCount++;
        }
      }

      let activePillIndex = 0;
      for (const node of activeCandidates) {
        if (activePillIndex >= 32) break;
        const pillEase = easeInOutCubic(node.pillT);
        if (pillEase <= 0.001) continue;

        const pill = hoverPillPool[activePillIndex++];
        if (!pill._shown) {
          pill._shown = true;
          pill.style.display = 'inline-flex';
        }
        if (pill._nid !== node.id) {
          pill._nid = node.id;
          pill._sx = NaN;
          pill._sy = NaN;
          pill._txt.textContent = node.label;
          pill._num.textContent = String((node.colorIdx % 30) + 1).padStart(2, '0');
        }

        const targetX = screenX[node.index];
        const targetY = screenY[node.index] - 10;
        if (Number.isFinite(pill._sx) && Number.isFinite(pill._sy)) {
          const smooth = 1 - Math.exp(-dt / CONFIG.labelSmooth);
          pill._sx += (targetX - pill._sx) * smooth;
          pill._sy += (targetY - pill._sy) * smooth;
        } else {
          pill._sx = targetX;
          pill._sy = targetY;
        }

        const pillScale = THREE.MathUtils.lerp(0.85, 1.0, pillEase);
        pill.style.transform = `translate3d(${pill._sx.toFixed(2)}px, ${pill._sy.toFixed(2)}px, 0) translate(-50%, -100%) scale(${pillScale.toFixed(3)})`;
        pill.style.opacity = String(THREE.MathUtils.clamp((0.25 + node.prox) * pillEase, 0, 1));
      }

      for (let p = activePillIndex; p < 32; p++) {
        const pill = hoverPillPool[p];
        if (pill._shown) {
          pill._shown = false;
          pill.style.display = 'none';
        }
      }

      // 8. Wandering Ambient Pill
      wanderingTimer -= dt;
      if (wanderingActive) {
        if (wanderingTimer <= 0) {
          wanderingActive = false;
          wanderingTimer = 2.0;
        }
      } else if (wanderingTimer <= 0) {
        const validNodes = nodes.filter(
          (n) =>
            n.depth > 0 &&
            n.appear > 0.4 &&
            depthArr[n.index] <= 1 &&
            n !== wanderingTarget &&
            n.prox < 0.05 &&
            screenX[n.index] >= 40 &&
            screenX[n.index] <= width - 40 &&
            screenY[n.index] >= 40 &&
            screenY[n.index] <= height - 40
        );
        if (validNodes.length > 0) {
          wanderingTarget = validNodes[Math.floor(Math.random() * validNodes.length)];
          wanderingTxt.textContent = wanderingTarget.label;
          wanderingActive = true;
          wanderingTimer = 2.2;
        } else {
          wanderingTimer = 0.5;
        }
      }

      wanderingProgress = THREE.MathUtils.clamp(wanderingProgress + (wanderingActive ? dt : -dt) / 0.5, 0, 1);
      if (wanderingProgress <= 0.001) {
        if (wanderingPill.style.display !== 'none') wanderingPill.style.display = 'none';
      } else {
        if (wanderingPill.style.display === 'none') wanderingPill.style.display = 'inline-flex';
        if (wanderingTarget && depthArr[wanderingTarget.index] <= 1) {
          const tx = screenX[wanderingTarget.index];
          const ty = screenY[wanderingTarget.index] - 10;
          if (Number.isFinite(wanderingSmoothedX) && Number.isFinite(wanderingSmoothedY)) {
            const smooth = 1 - Math.exp(-dt / CONFIG.labelSmooth);
            wanderingSmoothedX += (tx - wanderingSmoothedX) * smooth;
            wanderingSmoothedY += (ty - wanderingSmoothedY) * smooth;
          } else {
            wanderingSmoothedX = tx;
            wanderingSmoothedY = ty;
          }
          const scale = THREE.MathUtils.lerp(0.85, 1.0, easeInOutCubic(wanderingProgress));
          wanderingPill.style.transform = `translate3d(${wanderingSmoothedX.toFixed(2)}px, ${wanderingSmoothedY.toFixed(2)}px, 0) translate(-50%, -100%) scale(${scale.toFixed(3)})`;
          wanderingPill.style.opacity = String(easeInOutCubic(wanderingProgress));
        }
      }

      // 9. Render Scene
      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      destroyed = true;
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentElement) {
        renderer.domElement.parentElement.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Sync theme changes with DOM pill styles
  useEffect(() => {
    const labelsEl = labelsHostRef.current;
    if (!labelsEl) return;
    const bg = isInverted ? 'bg-[#18181b]/95' : 'bg-white/95';
    const border = isInverted ? 'border-neutral-700/80' : 'border-neutral-200/90';
    const text = isInverted ? 'text-neutral-100' : 'text-neutral-900';
    const bulletBg = isInverted ? 'bg-neutral-300' : 'bg-neutral-800';

    const pills = labelsEl.querySelectorAll('div');
    pills.forEach((el) => {
      el.className = `absolute pointer-events-none select-none inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border shadow-sm backdrop-blur-md ${bg} ${border} ${text}`;
      const b = el.querySelector('.bullet');
      if (b) b.className = `bullet w-1.5 h-1.5 rounded-full flex-shrink-0 ${bulletBg}`;
    });
  }, [isInverted]);

  return (
    <section
      ref={containerRef}
      className={`relative isolate w-full min-h-screen flex items-center justify-center transition-colors duration-700 overflow-hidden ${
        isInverted ? 'bg-black text-neutral-100' : 'bg-[#faf9f5] text-neutral-900'
      }`}
    >

      {/* Main 3D Graph Canvas & Floating Labels Container */}
      <div className="relative mx-auto w-full max-w-6xl h-[min(80vh,760px)] min-h-[420px] flex items-center justify-center cursor-grab active:cursor-grabbing">
        {/* Three.js Canvas Container */}
        <div ref={canvasHostRef} className="absolute inset-0 w-full h-full" />

        {/* 2D Projected Floating HTML Labels Layer */}
        <div ref={labelsHostRef} className="absolute inset-0 pointer-events-none overflow-hidden" />
      </div>
    </section>
  );
};

export default New3D;
