import React from 'react';

const HN: Record<string, string[]> = {
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  3: ['11111', '00010', '00100', '00010', '00001', '10001', '01110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  5: ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  6: ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  9: ['01110', '10001', '10011', '01111', '00001', '00010', '01100'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '%': ['11001', '11010', '00010', '00100', '01000', '01011', '10011'],
  'h': ['10000', '10000', '10000', '11110', '10001', '10001', '10001'],
  'k': ['10000', '10000', '10010', '10100', '11000', '10100', '10010'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

interface DotMatrixProps {
  value?: string | number;
  dot?: number;
  dotHeight?: number;
  gap?: number;
  gapY?: number;
  color?: string;
  className?: string;
  showOff?: boolean;
}

export const DotMatrix: React.FC<DotMatrixProps> = ({
  value = '0',
  dot = 4,
  dotHeight,
  gap = 2.4,
  gapY,
  color,
  className = '',
  showOff = false,
}) => {
  const chars = String(value).split('');
  const actualDotH = dotHeight ?? dot * 1.65;
  const actualGapY = gapY ?? gap * 1.35;

  const cellW = dot + gap;
  const cellH = actualDotH + actualGapY;
  const charWidth = 5 * cellW - gap;
  const charGap = cellW * 1.6;

  let currentX = 0;
  const charLayouts = chars.map((char) => {
    const rows = HN[char] ?? HN[' '];
    const x = currentX;
    currentX += charWidth + charGap;
    return { rows, x };
  });

  const totalWidth = Math.max(0, currentX - charGap);
  const totalHeight = 7 * cellH - actualGapY;
  const cornerRadius = Math.min(dot, actualDotH) * 0.5;

  return (
    <svg
      className={`dot-matrix ${className}`}
      style={{ color: color || undefined }}
      width={totalWidth}
      height={totalHeight}
      viewBox={`0 0 ${totalWidth} ${totalHeight}`}
      role="img"
      aria-label={String(value)}
    >
      {charLayouts.map((layout, charIdx) =>
        layout.rows.map((rowStr, rowIdx) =>
          rowStr.split('').map((cell, colIdx) => {
            const isOn = cell === '1';
            if (!isOn && !showOff) return null;
            return (
              <rect
                key={`${charIdx}-${rowIdx}-${colIdx}`}
                className={isOn ? 'dot-on' : 'dot-off'}
                x={layout.x + colIdx * cellW}
                y={rowIdx * cellH}
                width={dot}
                height={actualDotH}
                rx={cornerRadius}
              />
            );
          })
        )
      )}
    </svg>
  );
};
