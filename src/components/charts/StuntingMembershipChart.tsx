import React, { useRef, useState } from 'react';
import { FuzzySetParam } from '../../types/stunting';
import {
  evaluateMembership,
  formatNum,
  getUniverseBounds,
} from '../../utils/stuntingFuzzy';

interface StuntingMembershipChartProps {
  title: string;
  subtitle: string;
  unitLabel: string;
  sets: FuzzySetParam[];
  currentValue: number | null;
  step?: number;
  decimals?: number;
  onChangeValue?: (nextValue: number) => void;
}

export const StuntingMembershipChart: React.FC<StuntingMembershipChartProps> = ({
  title,
  subtitle,
  unitLabel,
  sets,
  currentValue,
  step = 0.5,
  decimals = 1,
  onChangeValue,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const width = 460;
  const height = 215;
  const padLeft = 44;
  const padRight = 20;
  const padTop = 26;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const { min, max } = getUniverseBounds(sets);
  const span = Math.max(1, max - min);
  const domainMin = min - span * 0.04;
  const domainMax = max + span * 0.04;
  const domainSpan = domainMax - domainMin;

  const toX = (val: number) =>
    padLeft + ((Math.max(domainMin, Math.min(domainMax, val)) - domainMin) / domainSpan) * plotW;

  const toY = (mu: number) => padTop + (1 - Math.max(0, Math.min(1, mu))) * plotH;

  const buildCurvePoints = (s: FuzzySetParam): string => {
    const pts: Array<[number, number]> = [];
    if (s.shape === 'left') {
      pts.push([domainMin, 1], [s.b, 1], [s.c, 0], [domainMax, 0]);
    } else if (s.shape === 'right') {
      pts.push([domainMin, 0], [s.a, 0], [s.b, 1], [domainMax, 1]);
    } else {
      pts.push([domainMin, 0], [s.a, 0], [s.b, 1], [s.c, 0], [domainMax, 0]);
    }
    return pts.map(([x, y]) => `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`).join(' ');
  };

  const buildAreaPath = (s: FuzzySetParam): string => {
    const pts: Array<[number, number]> = [];
    if (s.shape === 'left') {
      pts.push([domainMin, 1], [s.b, 1], [s.c, 0]);
    } else if (s.shape === 'right') {
      pts.push([s.a, 0], [s.b, 1], [domainMax, 1]);
    } else {
      pts.push([s.a, 0], [s.b, 1], [s.c, 0]);
    }
    const baseY = toY(0).toFixed(1);
    const firstX = toX(pts[0][0]).toFixed(1);
    const lastX = toX(pts[pts.length - 1][0]).toFixed(1);
    const lineSegs = pts.map(([x, y]) => `L ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`).join(' ');
    return `M ${firstX} ${baseY} ${lineSegs} L ${lastX} ${baseY} Z`;
  };

  const handlePointer = (clientX: number) => {
    if (!onChangeValue || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * width;
    const clampedPlotX = Math.max(padLeft, Math.min(width - padRight, relX));
    const ratio = (clampedPlotX - padLeft) / plotW;
    const rawValue = domainMin + ratio * domainSpan;
    const stepped = Math.round(rawValue / step) * step;
    const clampedValue = Number(Math.max(min, Math.min(max, stepped)).toFixed(decimals));
    onChangeValue(clampedValue);
  };

  const xTicks = [min, min + span * 0.25, min + span * 0.5, min + span * 0.75, max];
  const yTicks = [0, 0.5, 1];
  const hasValue = currentValue !== null && !Number.isNaN(currentValue);
  const cursorX = hasValue ? toX(currentValue) : 0;

  const memberships = sets.map((s) => ({
    set: s,
    mu: hasValue ? evaluateMembership(currentValue, s) : 0,
  }));

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
      </div>

      {/* Friendly percentage chips */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tabular-nums min-h-[20px]">
        {sets.map((s) => {
          const item = memberships.find((m) => m.set.key === s.key);
          const pct = item ? Math.round(item.mu * 100) : 0;
          return (
            <span key={s.key} className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: s.color }} />
              <span className="text-slate-600">{s.plainLabel}</span>
              {hasValue && pct > 0 && (
                <strong className="font-mono text-slate-900">{pct}%</strong>
              )}
            </span>
          );
        })}
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible select-none cursor-ew-resize"
        onPointerDown={(e) => {
          setIsDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          handlePointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!isDragging) return;
          handlePointer(e.clientX);
        }}
        onPointerUp={() => setIsDragging(false)}
        onPointerCancel={() => setIsDragging(false)}
        role="img"
        aria-label={`Grafik ${title}`}
      >
        {yTicks.map((tick) => {
          const y = toY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={tick === 0 ? '#cbd5e1' : '#f1f5f9'}
                strokeDasharray={tick === 0 ? undefined : '3 3'}
              />
              <text
                x={padLeft - 6}
                y={y + 3.5}
                textAnchor="end"
                className="fill-slate-400 text-[9.5px] font-mono"
              >
                {Math.round(tick * 100)}%
              </text>
            </g>
          );
        })}

        {sets.map((s) => (
          <path key={`${s.key}-area`} d={buildAreaPath(s)} fill={s.color} fillOpacity={0.08} />
        ))}

        {sets.map((s) => (
          <polyline
            key={`${s.key}-line`}
            points={buildCurvePoints(s)}
            fill="none"
            stroke={s.color}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        ))}

        {xTicks.map((val) => {
          const x = toX(val);
          return (
            <g key={val}>
              <line x1={x} y1={toY(0)} x2={x} y2={toY(0) + 4} stroke="#94a3b8" />
              <text
                x={x}
                y={toY(0) + 16}
                textAnchor="middle"
                className="fill-slate-500 text-[9.5px] font-mono"
              >
                {formatNum(val, decimals === 0 ? 0 : 1)} {unitLabel}
              </text>
            </g>
          );
        })}

        {hasValue && (
          <>
            <line
              x1={cursorX}
              y1={padTop - 4}
              x2={cursorX}
              y2={toY(0)}
              stroke="#0f766e"
              strokeWidth={1.75}
              strokeDasharray="4 3"
            />
            <g
              transform={`translate(${Math.max(
                padLeft + 30,
                Math.min(width - padRight - 30, cursorX)
              )}, ${padTop - 11})`}
            >
              <rect x={-30} y={-9} width={60} height={18} rx={4} fill="#0f766e" />
              <text
                x={0}
                y={3}
                textAnchor="middle"
                className="fill-white text-[9.5px] font-mono font-semibold"
              >
                {formatNum(currentValue, decimals)} {unitLabel}
              </text>
            </g>

            {memberships.map(({ set, mu }) => {
              if (mu <= 0.001) return null;
              return (
                <circle
                  key={`${set.key}-dot`}
                  cx={cursorX}
                  cy={toY(mu)}
                  r={4.8}
                  fill="#ffffff"
                  stroke={set.color}
                  strokeWidth={2.5}
                />
              );
            })}
          </>
        )}
      </svg>

      <div className="text-[11px] text-slate-400">
        Klik atau geser langsung pada grafik untuk menguji perubahan nilai
      </div>
    </div>
  );
};
