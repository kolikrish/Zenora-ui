import React, { useEffect, useRef } from 'react';

const SHOO_WORDS = ["Shoo!", "Whoosh!", "Bye!", "Off you go!"];

interface PlaneState {
  color: 'purple' | 'orange';
  colorRgb: string;
  speed: number;
  maxTurnRate: number;
  posX: number;
  posY: number;
  heading: number;
  currentBank: number;
  stage: 'PATROLLING' | 'EXITING' | 'OFFSCREEN';
  internalLegsDone: number;
  targetInternalLegs: number;
  lastExitSide: string;
  offscreenUntil: number;
  shooed: boolean;
  loopUntil: number;
  loopDir: number;
  currentTarget: { x: number; y: number };
  lastTailX: number;
  lastTailY: number;
  currentDash: { points: { x: number; y: number }[]; birth: number; lifetime: number; colorRgb: string } | null;
  currentDashLength: number;
  gapRemaining: number;
  planeEl: HTMLDivElement | null;
  shadowEl: HTMLDivElement | null;
  planeBody: HTMLDivElement | null;
}

export const FooterPaperPlanes: React.FC<{ className?: string }> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const purplePlaneRef = useRef<HTMLDivElement>(null);
  const purpleShadowRef = useRef<HTMLDivElement>(null);
  const purpleBodyRef = useRef<HTMLDivElement>(null);
  const orangePlaneRef = useRef<HTMLDivElement>(null);
  const orangeShadowRef = useRef<HTMLDivElement>(null);
  const orangeBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = container.clientWidth || 800;
    let height = container.clientHeight || 400;

    function resize() {
      if (!container || !canvas || !ctx) return;
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    const observer = new ResizeObserver(() => resize());
    observer.observe(container);

    function getRandomTarget(fromX: number, fromY: number) {
      const minDistance = 0.3 * Math.min(width, height);
      for (let i = 0; i < 10; i++) {
        const tx = width * (0.1 + 0.8 * Math.random());
        const ty = height * (0.1 + 0.8 * Math.random());
        if (Math.hypot(tx - fromX, ty - fromY) >= minDistance) {
          return { x: tx, y: ty };
        }
      }
      return { x: width * 0.5, y: height * 0.5 };
    }

    function getExitPoint(x: number, y: number, heading: number) {
      const cos = Math.cos(heading);
      const sin = Math.sin(heading);
      if (Math.abs(cos) > Math.abs(sin)) {
        if (cos > 0) return { x: width + 100, y: Math.max(30, Math.min(height - 30, y + 250 * sin)), side: 'right' };
        return { x: -100, y: Math.max(30, Math.min(height - 30, y + 250 * sin)), side: 'left' };
      }
      if (sin > 0) return { x: Math.max(30, Math.min(width - 30, x + 250 * cos)), y: height + 100, side: 'bottom' };
      return { x: Math.max(30, Math.min(width - 30, x + 250 * cos)), y: -100, side: 'top' };
    }

    const planes: PlaneState[] = [
      {
        color: 'purple',
        colorRgb: '165, 116, 244',
        speed: 180,
        maxTurnRate: 2.2,
        posX: -50,
        posY: 0.35 * height,
        heading: 0.2,
        currentBank: 0,
        stage: 'PATROLLING',
        internalLegsDone: 0,
        targetInternalLegs: 3,
        lastExitSide: 'left',
        offscreenUntil: 0,
        shooed: false,
        loopUntil: 0,
        loopDir: 1,
        currentTarget: getRandomTarget(-50, 0.35 * height),
        lastTailX: -70,
        lastTailY: 0.35 * height,
        currentDash: null,
        currentDashLength: 0,
        gapRemaining: 0,
        planeEl: purplePlaneRef.current,
        shadowEl: purpleShadowRef.current,
        planeBody: purpleBodyRef.current,
      },
      {
        color: 'orange',
        colorRgb: '255, 107, 74',
        speed: 170,
        maxTurnRate: 2.1,
        posX: width + 50,
        posY: 0.65 * height,
        heading: Math.PI - 0.2,
        currentBank: 0,
        stage: 'PATROLLING',
        internalLegsDone: 0,
        targetInternalLegs: 2,
        lastExitSide: 'right',
        offscreenUntil: 0,
        shooed: false,
        loopUntil: 0,
        loopDir: 1,
        currentTarget: getRandomTarget(width + 50, 0.65 * height),
        lastTailX: width + 70,
        lastTailY: 0.65 * height,
        currentDash: null,
        currentDashLength: 0,
        gapRemaining: 0,
        planeEl: orangePlaneRef.current,
        shadowEl: orangeShadowRef.current,
        planeBody: orangeBodyRef.current,
      },
    ];

    interface Dash {
      points: { x: number; y: number }[];
      birth: number;
      lifetime: number;
      colorRgb: string;
    }
    const dashes: Dash[] = [];

    interface Puff {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      birth: number;
    }
    const puffs: Puff[] = [];

    interface Confetti {
      x: number;
      y: number;
      vx: number;
      vy: number;
      spin: number;
      angle: number;
      size: number;
      birth: number;
      life: number;
      colorRgb: string;
    }
    const confettiList: Confetti[] = [];

    function triggerShoo(plane: PlaneState, clientX: number, clientY: number) {
      if (plane.shooed || plane.stage === 'OFFSCREEN') return;
      const now = performance.now();
      plane.shooed = true;
      plane.loopUntil = now + 750;
      plane.loopDir = Math.random() < 0.5 ? -1 : 1;
      plane.currentDash = null;

      // Puffs
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + 0.5 * Math.random();
        puffs.push({
          x: clientX + 8 * Math.cos(angle),
          y: clientY + 6 * Math.sin(angle),
          vx: 35 * Math.cos(angle),
          vy: 25 * Math.sin(angle) - 25,
          r: 7 + 6 * Math.random(),
          birth: now,
        });
      }

      // Confetti
      for (let i = 0; i < 18; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4;
        const vel = 220 + 260 * Math.random();
        confettiList.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * vel,
          vy: Math.sin(angle) * vel,
          spin: (Math.random() - 0.5) * 16,
          angle: Math.random() * Math.PI * 2,
          size: 3.5 + 4 * Math.random(),
          birth: now,
          life: 800 + 400 * Math.random(),
          colorRgb: Math.random() < 0.7 ? plane.colorRgb : '255, 255, 255',
        });
      }

      // Word popup
      const word = SHOO_WORDS[Math.floor(Math.random() * SHOO_WORDS.length)];
      const textSpan = document.createElement('span');
      textSpan.textContent = word;
      textSpan.className = 'pointer-events-none absolute left-0 top-0 whitespace-nowrap text-lg font-bold font-mono tracking-wide z-50';
      textSpan.style.color = `rgb(${plane.colorRgb})`;
      container?.appendChild(textSpan);

      const rot = (Math.random() - 0.5) * 20;
      const baseTransform = `translate(${clientX}px, ${clientY}px) translate(-50%, -50%)`;
      textSpan.animate(
        [
          { transform: `${baseTransform} rotate(${rot}deg) scale(0.3)`, opacity: 0 },
          { transform: `${baseTransform} rotate(${rot}deg) scale(1.15)`, opacity: 1, offset: 0.25 },
          { transform: `${baseTransform} translateY(-0.8rem) rotate(${rot}deg) scale(1)`, opacity: 1, offset: 0.6 },
          { transform: `${baseTransform} translateY(-2.8rem) rotate(${rot}deg) scale(0.9)`, opacity: 0 },
        ],
        { duration: 1000, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      ).finished.then(() => textSpan.remove());
    }

    const clickHandlers = planes.map((p) => (e: MouseEvent) => {
      e.stopPropagation();
      triggerShoo(p, p.posX, p.posY);
    });

    planes.forEach((p, idx) => {
      p.planeEl?.addEventListener('click', clickHandlers[idx]);
    });

    let lastTime = performance.now();
    let animId: number;

    function render(currentTime: number) {
      if (!ctx) return;
      const dt = Math.min(currentTime - lastTime, 40);
      lastTime = currentTime;
      const dtSec = dt / 1000;

      for (const p of planes) {
        if (p.stage === 'OFFSCREEN') {
          if (currentTime >= p.offscreenUntil) {
            const sides = ['left', 'right', 'top', 'bottom'].filter((s) => s !== p.lastExitSide);
            const side = sides[Math.floor(Math.random() * sides.length)];
            if (side === 'left') {
              p.posX = -60;
              p.posY = height * (0.2 + 0.6 * Math.random());
              p.heading = (Math.random() - 0.5) * 0.5;
            } else if (side === 'right') {
              p.posX = width + 60;
              p.posY = height * (0.2 + 0.6 * Math.random());
              p.heading = Math.PI + (Math.random() - 0.5) * 0.5;
            } else if (side === 'top') {
              p.posX = width * (0.2 + 0.6 * Math.random());
              p.posY = -60;
              p.heading = Math.PI / 2 + (Math.random() - 0.5) * 0.5;
            } else {
              p.posX = width * (0.2 + 0.6 * Math.random());
              p.posY = height + 60;
              p.heading = -Math.PI / 2 + (Math.random() - 0.5) * 0.5;
            }
            p.lastTailX = p.posX - 22 * Math.cos(p.heading);
            p.lastTailY = p.posY - 22 * Math.sin(p.heading);
            p.currentDash = null;
            p.gapRemaining = 0;
            p.currentTarget = getRandomTarget(p.posX, p.posY);
            p.stage = 'PATROLLING';
            p.internalLegsDone = 0;
            p.targetInternalLegs = 2 + Math.floor(2 * Math.random());
            p.shooed = false;
          }
        } else if (p.shooed && currentTime < p.loopUntil) {
          p.heading += p.loopDir * ((2 * Math.PI) / 0.75) * dtSec;
          p.currentBank += (32 * p.loopDir - p.currentBank) * 0.2;
          p.posX += Math.cos(p.heading) * p.speed * 1.35 * dtSec;
          p.posY += Math.sin(p.heading) * p.speed * 1.35 * dtSec;
        } else {
          if (p.shooed && p.stage === 'PATROLLING') {
            const exit = getExitPoint(p.posX, p.posY, p.heading);
            p.currentTarget = { x: exit.x, y: exit.y };
            p.lastExitSide = exit.side;
            p.stage = 'EXITING';
          }

          const dx = p.currentTarget.x - p.posX;
          const dy = p.currentTarget.y - p.posY;
          const dist = Math.hypot(dx, dy);
          let targetAngle = Math.atan2(dy, dx) - p.heading;
          while (targetAngle > Math.PI) targetAngle -= 2 * Math.PI;
          while (targetAngle < -Math.PI) targetAngle += 2 * Math.PI;

          const turnStep = p.maxTurnRate * dtSec;
          const clampedTurn = Math.max(-turnStep, Math.min(turnStep, targetAngle));
          p.heading += clampedTurn;

          const targetBank = Math.max(-26, Math.min(26, (clampedTurn / (dtSec || 0.016)) * 12));
          p.currentBank += (targetBank - p.currentBank) * 0.1;

          const speedMult = p.shooed ? 2.6 : 1.0;
          p.posX += Math.cos(p.heading) * p.speed * speedMult * dtSec;
          p.posY += Math.sin(p.heading) * p.speed * speedMult * dtSec;

          if (p.stage === 'PATROLLING') {
            const overshoot = Math.cos(targetAngle) < 0 && dist < 140;
            if (dist < 100 || overshoot) {
              p.internalLegsDone++;
              if (p.internalLegsDone >= p.targetInternalLegs) {
                const exit = getExitPoint(p.posX, p.posY, p.heading);
                p.currentTarget = { x: exit.x, y: exit.y };
                p.lastExitSide = exit.side;
                p.stage = 'EXITING';
              } else {
                p.currentTarget = getRandomTarget(p.posX, p.posY);
              }
            }
          } else if (p.stage === 'EXITING') {
            if (p.posX < -70 || p.posX > width + 70 || p.posY < -70 || p.posY > height + 70) {
              p.stage = 'OFFSCREEN';
              p.offscreenUntil = currentTime + 2000 + 1500 * Math.random();
              p.currentDash = null;
            }
          }
        }

        const deg = p.heading * (180 / Math.PI);
        const isVisible = p.stage !== 'OFFSCREEN' && p.posX >= -60 && p.posX <= width + 60 && p.posY >= -60 && p.posY <= height + 60;

        if (p.planeEl) {
          p.planeEl.style.transform = `translate3d(${p.posX}px, ${p.posY}px, 0) rotate(${deg}deg)`;
          p.planeEl.style.opacity = isVisible ? '1' : '0';
        }
        if (p.planeBody) {
          p.planeBody.style.transform = `rotateX(${p.currentBank.toFixed(1)}deg)`;
        }
        if (p.shadowEl) {
          const shadowX = p.posX + 18;
          const shadowY = p.posY + 26;
          const squash = (0.8 * Math.max(0.4, Math.cos((p.currentBank * Math.PI) / 180))).toFixed(2);
          p.shadowEl.style.transform = `translate3d(${shadowX}px, ${shadowY}px, 0) rotate(${deg}deg) scale(0.8, ${squash})`;
          p.shadowEl.style.opacity = isVisible ? '0.3' : '0';
        }

        // Flight smoke trail calculation
        const tailX = p.posX - 22 * Math.cos(p.heading);
        const tailY = p.posY - 22 * Math.sin(p.heading);
        const isShooLoop = p.shooed && currentTime < p.loopUntil;

        if (!isShooLoop && p.stage !== 'OFFSCREEN') {
          const tailDist = Math.hypot(tailX - p.lastTailX, tailY - p.lastTailY);
          if (tailDist > 0.3 && tailDist < 80) {
            if (p.gapRemaining > 0) {
              p.gapRemaining -= tailDist;
              if (p.gapRemaining <= 0) {
                p.currentDash = { points: [{ x: tailX, y: tailY }], birth: currentTime, lifetime: 1400, colorRgb: p.colorRgb };
                p.currentDashLength = 0;
                dashes.push(p.currentDash);
              }
            } else if (p.currentDash) {
              p.currentDash.points.push({ x: tailX, y: tailY });
              p.currentDashLength += tailDist;
              if (p.currentDashLength >= 10) {
                p.currentDash = null;
                p.gapRemaining = 8;
              }
            } else {
              p.currentDash = { points: [{ x: tailX, y: tailY }], birth: currentTime, lifetime: 1400, colorRgb: p.colorRgb };
              p.currentDashLength = 0;
              dashes.push(p.currentDash);
            }
          }
        }
        p.lastTailX = tailX;
        p.lastTailY = tailY;
      }

      ctx.clearRect(0, 0, width, height);

      // Draw dashed trails
      for (let i = dashes.length - 1; i >= 0; i--) {
        const d = dashes[i];
        const age = (currentTime - d.birth) / d.lifetime;
        if (age >= 1 || d.points.length < 2) {
          if (age >= 1) dashes.splice(i, 1);
          continue;
        }
        const alpha = (1 - age) * 0.65;
        ctx.strokeStyle = `rgba(${d.colorRgb}, ${alpha})`;
        ctx.lineWidth = 2.0;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(d.points[0].x, d.points[0].y);
        for (let j = 1; j < d.points.length; j++) {
          ctx.lineTo(d.points[j].x, d.points[j].y);
        }
        ctx.stroke();
      }

      // Draw smoke puffs
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        const age = (currentTime - p.birth) / 600;
        if (age >= 1) {
          puffs.splice(i, 1);
          continue;
        }
        p.x += p.vx * dtSec;
        p.y += p.vy * dtSec;
        ctx.fillStyle = `rgba(255, 255, 255, ${(1 - age) * 0.7})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 + 0.7 * age), 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw confetti
      for (let i = confettiList.length - 1; i >= 0; i--) {
        const c = confettiList[i];
        const age = (currentTime - c.birth) / c.life;
        if (age >= 1) {
          confettiList.splice(i, 1);
          continue;
        }
        c.x += c.vx * dtSec;
        c.y += c.vy * dtSec + 110 * dtSec * dtSec;
        c.angle += c.spin * dtSec;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.angle);
        ctx.fillStyle = `rgba(${c.colorRgb}, ${1 - age})`;
        ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size);
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    }

    animId = requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animId);
      planes.forEach((p, idx) => {
        p.planeEl?.removeEventListener('click', clickHandlers[idx]);
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 z-30 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Canvas for trails, smoke puffs, and confetti */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* ================= PURPLE PLANE SHADOW ================= */}
      <div
        ref={purpleShadowRef}
        className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 opacity-0"
        style={{ willChange: 'transform, opacity' }}
      >
        <svg viewBox="0 0 80 80" className="h-10 w-10 md:h-12 md:w-12 blur-[2px]" fill="none">
          <polygon points="76,40 8,14 40,40 8,66" fill="rgba(15, 6, 28, 0.9)" />
          <polygon points="76,40 8,40 40,40" fill="rgba(8, 3, 16, 0.95)" />
        </svg>
      </div>

      {/* ================= PURPLE PLANE BODY ================= */}
      <div
        ref={purplePlaneRef}
        title="Shoo!"
        className="pointer-events-auto absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2.5 opacity-0 group/plane"
        style={{ willChange: 'transform, opacity', perspective: '700px' }}
      >
        <div ref={purpleBodyRef} style={{ transformStyle: 'preserve-3d', willChange: 'transform', transition: 'transform 0.08s ease-out' }}>
          <svg viewBox="0 0 80 80" className="h-10 w-10 md:h-12 md:w-12 drop-shadow-md group-hover/plane:scale-110 transition-transform" fill="none">
            <defs>
              <linearGradient id="footer-wing-top-purple" x1="0" y1="0" x2="1" y2="0.5">
                <stop offset="0%" stopColor="#C4A0FF" />
                <stop offset="50%" stopColor="#A574F4" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
              <linearGradient id="footer-wing-bot-purple" x1="0" y1="1" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#9F67F4" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            <polygon points="76,40 8,14 40,40" fill="url(#footer-wing-top-purple)" stroke="#9061E0" strokeWidth="0.6" />
            <polygon points="76,40 8,66 40,40" fill="url(#footer-wing-bot-purple)" stroke="#7C3AED" strokeWidth="0.6" />
            <line x1="76" y1="40" x2="8" y2="40" stroke="#6D28D9" strokeWidth="0.9" opacity="0.55" />
            <polygon points="40,40 30,33 30,47" fill="#7C3AED" stroke="#6D28D9" strokeWidth="0.5" opacity="0.85" />
            <line x1="68" y1="37" x2="20" y2="22" stroke="white" strokeWidth="0.6" opacity="0.3" />
            <line x1="68" y1="43" x2="20" y2="58" stroke="white" strokeWidth="0.4" opacity="0.15" />
          </svg>
        </div>
      </div>

      {/* ================= ORANGE PLANE SHADOW ================= */}
      <div
        ref={orangeShadowRef}
        className="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 opacity-0"
        style={{ willChange: 'transform, opacity' }}
      >
        <svg viewBox="0 0 80 80" className="h-10 w-10 md:h-12 md:w-12 blur-[2px]" fill="none">
          <polygon points="76,40 8,14 40,40 8,66" fill="rgba(28, 10, 4, 0.9)" />
          <polygon points="76,40 8,40 40,40" fill="rgba(16, 5, 2, 0.95)" />
        </svg>
      </div>

      {/* ================= ORANGE PLANE BODY ================= */}
      <div
        ref={orangePlaneRef}
        title="Shoo!"
        className="pointer-events-auto absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2.5 opacity-0 group/plane"
        style={{ willChange: 'transform, opacity', perspective: '700px' }}
      >
        <div ref={orangeBodyRef} style={{ transformStyle: 'preserve-3d', willChange: 'transform', transition: 'transform 0.08s ease-out' }}>
          <svg viewBox="0 0 80 80" className="h-10 w-10 md:h-12 md:w-12 drop-shadow-md group-hover/plane:scale-110 transition-transform" fill="none">
            <defs>
              <linearGradient id="footer-wing-top-orange" x1="0" y1="0" x2="1" y2="0.5">
                <stop offset="0%" stopColor="#FFA67A" />
                <stop offset="50%" stopColor="#FF7A45" />
                <stop offset="100%" stopColor="#FF5230" />
              </linearGradient>
              <linearGradient id="footer-wing-bot-orange" x1="0" y1="1" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#F56036" />
                <stop offset="100%" stopColor="#EA401A" />
              </linearGradient>
            </defs>
            <polygon points="76,40 8,14 40,40" fill="url(#footer-wing-top-orange)" stroke="#EA401A" strokeWidth="0.6" />
            <polygon points="76,40 8,66 40,40" fill="url(#footer-wing-bot-orange)" stroke="#D4320F" strokeWidth="0.6" />
            <line x1="76" y1="40" x2="8" y2="40" stroke="#C02607" strokeWidth="0.9" opacity="0.55" />
            <polygon points="40,40 30,33 30,47" fill="#EA401A" stroke="#C02607" strokeWidth="0.5" opacity="0.85" />
            <line x1="68" y1="37" x2="20" y2="22" stroke="white" strokeWidth="0.6" opacity="0.3" />
            <line x1="68" y1="43" x2="20" y2="58" stroke="white" strokeWidth="0.4" opacity="0.15" />
          </svg>
        </div>
      </div>
    </div>
  );
};