import React from 'react';
import {
  FuzzySetParam,
  StatusGiziKey,
  StuntingCalculationResult,
} from '../../types/stunting';
import { formatNum } from '../../utils/stuntingFuzzy';

interface StuntingDefuzzificationChartProps {
  statusParams: Record<StatusGiziKey, FuzzySetParam<StatusGiziKey>>;
  result: StuntingCalculationResult | null;
}

export const StuntingDefuzzificationChart: React.FC<StuntingDefuzzificationChartProps> = ({
  statusParams,
  result,
}) => {
  const width = 900;
  const height = 240;
  const padLeft = 48;
  const padRight = 24;
  const padTop = 32;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toX = (val: number) => padLeft + (Math.max(0, Math.min(100, val)) / 100) * plotW;
  const toY = (mu: number) => padTop + (1 - Math.max(0, Math.min(1, mu))) * plotH;

  const yTicks = [0, 0.5, 1];
  const xTicks = [0, 25, 50, 65, 80, 100];

  const hasResult = result !== null && result.zRaw !== null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Grafik Penentuan Skor Akhir Status Gizi (Skala 1–100)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Gabungan seluruh penilaian usia, berat, dan tinggi badan ditarik menjadi satu skor akhir yang menentukan kategori gizi anak
          </p>
        </div>

        {hasResult && result.zRaw !== null && (
          <div className="text-xs font-mono tabular-nums text-teal-800 font-semibold">
            Skor Akhir: {formatNum(result.zRaw)} ({result.statusLabel})
          </div>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Grafik skor akhir status gizi skala 1 sampai 100"
      >
        {/* 3 Status Zones */}
        <rect x={toX(0)} y={padTop} width={toX(50) - toX(0)} height={plotH} fill="#dc2626" fillOpacity={0.05} />
        <rect x={toX(50)} y={padTop} width={toX(80) - toX(50)} height={plotH} fill="#16a34a" fillOpacity={0.06} />
        <rect x={toX(80)} y={padTop} width={toX(100) - toX(80)} height={plotH} fill="#d97706" fillOpacity={0.05} />

        <text x={toX(25)} y={padTop + 16} textAnchor="middle" className="fill-red-700 text-[11px] font-semibold opacity-80">
          Zona Gizi Kurang (1–50)
        </text>
        <text x={toX(65)} y={padTop + 16} textAnchor="middle" className="fill-green-700 text-[11px] font-semibold opacity-80">
          Zona Gizi Baik (50–80)
        </text>
        <text x={toX(90)} y={padTop + 16} textAnchor="middle" className="fill-amber-700 text-[11px] font-semibold opacity-80">
          Zona Gizi Lebih (80–100)
        </text>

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
              <text x={padLeft - 8} y={y + 4} textAnchor="end" className="fill-slate-400 text-[10px] font-mono">
                {Math.round(tick * 100)}%
              </text>
            </g>
          );
        })}

        {/* Monotonic & Center Reference Curves */}
        <line
          x1={toX(statusParams.kurang.c)}
          y1={toY(0)}
          x2={toX(statusParams.kurang.a)}
          y2={toY(1)}
          stroke={statusParams.kurang.color}
          strokeWidth={1.8}
          strokeDasharray="5 4"
          opacity={0.75}
        />
        <polyline
          points={`${toX(statusParams.baik.a)},${toY(0)} ${toX(statusParams.baik.b)},${toY(1)} ${toX(statusParams.baik.c)},${toY(0)}`}
          fill="none"
          stroke={statusParams.baik.color}
          strokeWidth={1.8}
          opacity={0.65}
        />
        <line
          x1={toX(statusParams.lebih.a)}
          y1={toY(0)}
          x2={toX(statusParams.lebih.c)}
          y2={toY(1)}
          stroke={statusParams.lebih.color}
          strokeWidth={1.8}
          strokeDasharray="5 4"
          opacity={0.75}
        />

        {xTicks.map((val) => {
          const x = toX(val);
          return (
            <g key={val}>
              <line x1={x} y1={toY(0)} x2={x} y2={toY(0) + 5} stroke="#94a3b8" />
              <text x={x} y={toY(0) + 18} textAnchor="middle" className="fill-slate-500 text-[10px] font-mono">
                {val}
              </text>
            </g>
          );
        })}

        {/* Active rule dots when populated */}
        {hasResult &&
          result.activeEvaluations.map((ev) => {
            const zx = toX(ev.z);
            const ay = toY(ev.alpha);
            const color = statusParams[ev.rule.statusGizi].color;
            return (
              <g key={ev.rule.id}>
                <line x1={zx} y1={ay} x2={zx} y2={toY(0)} stroke={color} strokeWidth={1.2} opacity={0.55} />
                <circle cx={zx} cy={ay} r={4.5} fill="#ffffff" stroke={color} strokeWidth={2.2} />
              </g>
            );
          })}

        {/* Final Score Marker */}
        {hasResult && result.zRaw !== null && (
          <g>
            <line
              x1={toX(result.zRaw)}
              y1={padTop - 8}
              x2={toX(result.zRaw)}
              y2={toY(0)}
              stroke="#0f766e"
              strokeWidth={2.5}
            />
            <g
              transform={`translate(${Math.max(
                padLeft + 56,
                Math.min(width - padRight - 56, toX(result.zRaw))
              )}, ${padTop - 16})`}
            >
              <rect x={-56} y={-10} width={112} height={20} rx={4} fill="#0f766e" />
              <text
                x={0}
                y={3}
                textAnchor="middle"
                className="fill-white text-[10px] font-mono font-semibold"
              >
                Skor Z = {formatNum(result.zRaw)}
              </text>
            </g>
          </g>
        )}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
        <span>
          {hasResult
            ? 'Titik berwarna menunjukkan kontribusi tiap kondisi yang cocok; garis hijau tua adalah skor akhir anak Anda.'
            : 'Masukkan usia, berat, dan tinggi badan di atas untuk melihat posisi skor akhir anak Anda pada grafik ini.'}
        </span>
      </div>
    </div>
  );
};
