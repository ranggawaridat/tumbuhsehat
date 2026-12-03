import {
  BeratSetKey,
  ExpertGuidance,
  FuzzySetParam,
  StatusGiziKey,
  StuntingCalculationResult,
  StuntingFuzzyParameters,
  StuntingFuzzyRule,
  StuntingRuleEvaluation,
  TinggiSetKey,
  UsiaSetKey,
} from '../types/stunting';

export const DEFAULT_STUNTING_PARAMETERS: StuntingFuzzyParameters = {
  usia: {
    muda: {
      key: 'muda',
      label: '12–28 Bulan',
      plainLabel: 'Batita Awal',
      shape: 'left',
      a: 12,
      b: 18,
      c: 30,
      color: '#0284c7',
    },
    sedang: {
      key: 'sedang',
      label: '20–46 Bulan',
      plainLabel: 'Balita Tengah',
      shape: 'triangle',
      a: 20,
      b: 33,
      c: 46,
      color: '#0f766e',
    },
    tua: {
      key: 'tua',
      label: '36–60 Bulan',
      plainLabel: 'Pra-Sekolah',
      shape: 'right',
      a: 36,
      b: 48,
      c: 60,
      color: '#7c3aed',
    },
  },
  berat: {
    kurang: {
      key: 'kurang',
      label: 'Kurang',
      plainLabel: 'Berat Kurang',
      shape: 'left',
      a: 6,
      b: 9.5,
      c: 13.6,
      color: '#dc2626',
    },
    normal: {
      key: 'normal',
      label: 'Normal',
      plainLabel: 'Berat Normal',
      shape: 'triangle',
      a: 10.2,
      b: 13.8,
      c: 17.2,
      color: '#16a34a',
    },
    lebih: {
      key: 'lebih',
      label: 'Lebih',
      plainLabel: 'Berat Lebih',
      shape: 'right',
      a: 13.8,
      b: 19.0,
      c: 22,
      color: '#d97706',
    },
  },
  tinggi: {
    pendek: {
      key: 'pendek',
      label: 'Pendek',
      plainLabel: 'Tinggi Kurang',
      shape: 'left',
      a: 65,
      b: 79,
      c: 91,
      color: '#dc2626',
    },
    sedang: {
      key: 'sedang',
      label: 'Sedang',
      plainLabel: 'Tinggi Normal',
      shape: 'triangle',
      a: 81,
      b: 93,
      c: 103,
      color: '#16a34a',
    },
    tinggi: {
      key: 'tinggi',
      label: 'Tinggi',
      plainLabel: 'Tinggi Ideal+',
      shape: 'right',
      a: 93,
      b: 103,
      c: 115,
      color: '#0284c7',
    },
  },
  statusGizi: {
    kurang: {
      key: 'kurang',
      label: 'Gizi Kurang',
      plainLabel: 'Gizi Kurang (1–50)',
      shape: 'left',
      a: 1,
      b: 25,
      c: 50,
      color: '#dc2626',
    },
    baik: {
      key: 'baik',
      label: 'Gizi Baik',
      plainLabel: 'Gizi Baik (50–80)',
      shape: 'triangle',
      a: 50,
      b: 65,
      c: 80,
      color: '#16a34a',
    },
    lebih: {
      key: 'lebih',
      label: 'Gizi Lebih',
      plainLabel: 'Gizi Lebih (80–100)',
      shape: 'right',
      a: 80,
      b: 90,
      c: 100,
      color: '#d97706',
    },
  },
};

export const DEFAULT_STUNTING_RULES: StuntingFuzzyRule[] = [
  { id: 'R1', usia: 'muda', berat: 'kurang', tinggi: 'pendek', statusGizi: 'kurang' },
  { id: 'R2', usia: 'muda', berat: 'kurang', tinggi: 'sedang', statusGizi: 'kurang' },
  { id: 'R3', usia: 'muda', berat: 'kurang', tinggi: 'tinggi', statusGizi: 'kurang' },
  { id: 'R4', usia: 'muda', berat: 'normal', tinggi: 'pendek', statusGizi: 'lebih' },
  { id: 'R5', usia: 'muda', berat: 'normal', tinggi: 'sedang', statusGizi: 'baik' },
  { id: 'R6', usia: 'muda', berat: 'normal', tinggi: 'tinggi', statusGizi: 'baik' },
  { id: 'R7', usia: 'muda', berat: 'lebih', tinggi: 'pendek', statusGizi: 'lebih' },
  { id: 'R8', usia: 'muda', berat: 'lebih', tinggi: 'sedang', statusGizi: 'lebih' },
  { id: 'R9', usia: 'muda', berat: 'lebih', tinggi: 'tinggi', statusGizi: 'lebih' },

  { id: 'R10', usia: 'sedang', berat: 'kurang', tinggi: 'pendek', statusGizi: 'kurang' },
  { id: 'R11', usia: 'sedang', berat: 'kurang', tinggi: 'sedang', statusGizi: 'kurang' },
  { id: 'R12', usia: 'sedang', berat: 'kurang', tinggi: 'tinggi', statusGizi: 'kurang' },
  { id: 'R13', usia: 'sedang', berat: 'normal', tinggi: 'pendek', statusGizi: 'baik' },
  { id: 'R14', usia: 'sedang', berat: 'normal', tinggi: 'sedang', statusGizi: 'baik' },
  { id: 'R15', usia: 'sedang', berat: 'normal', tinggi: 'tinggi', statusGizi: 'baik' },
  { id: 'R16', usia: 'sedang', berat: 'lebih', tinggi: 'pendek', statusGizi: 'lebih' },
  { id: 'R17', usia: 'sedang', berat: 'lebih', tinggi: 'sedang', statusGizi: 'lebih' },
  { id: 'R18', usia: 'sedang', berat: 'lebih', tinggi: 'tinggi', statusGizi: 'lebih' },

  { id: 'R19', usia: 'tua', berat: 'kurang', tinggi: 'pendek', statusGizi: 'kurang' },
  { id: 'R20', usia: 'tua', berat: 'kurang', tinggi: 'sedang', statusGizi: 'kurang' },
  { id: 'R21', usia: 'tua', berat: 'kurang', tinggi: 'tinggi', statusGizi: 'kurang' },
  { id: 'R22', usia: 'tua', berat: 'normal', tinggi: 'pendek', statusGizi: 'baik' },
  { id: 'R23', usia: 'tua', berat: 'normal', tinggi: 'sedang', statusGizi: 'kurang' },
  { id: 'R24', usia: 'tua', berat: 'normal', tinggi: 'tinggi', statusGizi: 'kurang' },
  { id: 'R25', usia: 'tua', berat: 'lebih', tinggi: 'pendek', statusGizi: 'lebih' },
  { id: 'R26', usia: 'tua', berat: 'lebih', tinggi: 'sedang', statusGizi: 'lebih' },
  { id: 'R27', usia: 'tua', berat: 'lebih', tinggi: 'tinggi', statusGizi: 'baik' },
];

export function evaluateMembership(value: number, param: FuzzySetParam): number {
  const { shape, a, b, c } = param;

  if (shape === 'left') {
    if (value <= b) return 1;
    if (value >= c) return 0;
    const denom = c - b;
    return denom === 0 ? 0 : Math.max(0, Math.min(1, (c - value) / denom));
  }

  if (shape === 'right') {
    if (value <= a) return 0;
    if (value >= b) return 1;
    const denom = b - a;
    return denom === 0 ? 0 : Math.max(0, Math.min(1, (value - a) / denom));
  }

  if (value <= a || value >= c) return 0;
  if (value <= b) {
    const denom = b - a;
    return denom === 0 ? 1 : Math.max(0, Math.min(1, (value - a) / denom));
  }
  const denom = c - b;
  return denom === 0 ? 1 : Math.max(0, Math.min(1, (c - value) / denom));
}

export function calculateConsequentZ(
  alpha: number,
  consequent: StatusGiziKey,
  statusParams: Record<StatusGiziKey, FuzzySetParam<StatusGiziKey>>
): number {
  const { a, b, c } = statusParams[consequent];
  if (consequent === 'kurang') return c - alpha * (c - a);
  if (consequent === 'lebih') return a + alpha * (c - a);
  if (alpha < 0.5) return (a + c) / 2;
  const zLeft = a + alpha * (b - a);
  const zRight = c - alpha * (c - b);
  return (zLeft + zRight) / 2;
}

export function interpretStatusGizi(z: number): {
  key: StatusGiziKey;
  label: string;
} {
  if (z < 50) return { key: 'kurang', label: 'Gizi Kurang' };
  if (z <= 80) return { key: 'baik', label: 'Gizi Baik' };
  return { key: 'lebih', label: 'Gizi Lebih' };
}

export function calculateStuntingTsukamoto(
  usiaBulan: number,
  beratKg: number,
  tinggiCm: number,
  params: StuntingFuzzyParameters = DEFAULT_STUNTING_PARAMETERS,
  rules: StuntingFuzzyRule[] = DEFAULT_STUNTING_RULES
): StuntingCalculationResult {
  const muUsia: Record<UsiaSetKey, number> = {
    muda: evaluateMembership(usiaBulan, params.usia.muda),
    sedang: evaluateMembership(usiaBulan, params.usia.sedang),
    tua: evaluateMembership(usiaBulan, params.usia.tua),
  };

  const muBerat: Record<BeratSetKey, number> = {
    kurang: evaluateMembership(beratKg, params.berat.kurang),
    normal: evaluateMembership(beratKg, params.berat.normal),
    lebih: evaluateMembership(beratKg, params.berat.lebih),
  };

  const muTinggi: Record<TinggiSetKey, number> = {
    pendek: evaluateMembership(tinggiCm, params.tinggi.pendek),
    sedang: evaluateMembership(tinggiCm, params.tinggi.sedang),
    tinggi: evaluateMembership(tinggiCm, params.tinggi.tinggi),
  };

  const evaluations: StuntingRuleEvaluation[] = rules.map((rule) => {
    const mU = muUsia[rule.usia];
    const mB = muBerat[rule.berat];
    const mT = muTinggi[rule.tinggi];
    const alpha = Math.min(mU, mB, mT);
    const isActive = alpha > 0;
    const z = isActive ? calculateConsequentZ(alpha, rule.statusGizi, params.statusGizi) : 0;

    return {
      rule,
      muUsia: mU,
      muBerat: mB,
      muTinggi: mT,
      alpha,
      z,
      alphaZ: alpha * z,
      isActive,
    };
  });

  const activeEvaluations = evaluations.filter((e) => e.isActive);
  const sumAlpha = activeEvaluations.reduce((acc, e) => acc + e.alpha, 0);
  const sumAlphaZ = activeEvaluations.reduce((acc, e) => acc + e.alphaZ, 0);
  const zRaw = sumAlpha > 0 ? Number((sumAlphaZ / sumAlpha).toFixed(2)) : null;
  const interp = zRaw !== null ? interpretStatusGizi(zRaw) : null;

  const uBounds = getUniverseBounds(Object.values(params.usia));
  const bBounds = getUniverseBounds(Object.values(params.berat));
  const tBounds = getUniverseBounds(Object.values(params.tinggi));

  return {
    inputUsia: usiaBulan,
    inputBerat: beratKg,
    inputTinggi: tinggiCm,
    muUsia,
    muBerat,
    muTinggi,
    evaluations,
    activeEvaluations,
    sumAlpha,
    sumAlphaZ,
    zRaw,
    statusGizi: interp ? interp.key : null,
    statusLabel: interp ? interp.label : 'Di Luar Rentang',
    outOfRangeWarnings: {
      usiaOut: usiaBulan < uBounds.min || usiaBulan > uBounds.max,
      beratOut: beratKg < bBounds.min || beratKg > bBounds.max,
      tinggiOut: tinggiCm < tBounds.min || tinggiCm > tBounds.max,
    },
  };
}

export function getUniverseBounds(sets: FuzzySetParam[]): { min: number; max: number } {
  return {
    min: Math.min(...sets.map((s) => s.a)),
    max: Math.max(...sets.map((s) => s.c)),
  };
}

export function getExpertScreeningAdvice(
  status: StatusGiziKey | null,
  usiaBulan: number,
  beratKg: number,
  tinggiCm: number
): ExpertGuidance {
  if (status === 'kurang') {
    return {
      judul: 'Perlu Perhatian · Risiko Gizi Kurang',
      ringkasan: `Untuk anak usia ${usiaBulan} bulan dengan berat ${formatNum(beratKg)} kg dan tinggi ${formatNum(tinggiCm, 1)} cm, hasil analisis berada di kategori Gizi Kurang sehingga perlu pemantauan pertumbuhan lebih intensif.`,
      saranTindakan: [
        'Bawa anak ke Posyandu atau Puskesmas terdekat untuk verifikasi pengukuran dan konsultasi gizi.',
        'Perbanyak asupan protein hewani harian seperti telur, ikan, daging ayam, atau susu sesuai usia.',
        'Pantau kembali berat dan tinggi badan setiap 2–4 minggu untuk melihat perkembangan.',
      ],
    };
  }
  if (status === 'lebih') {
    return {
      judul: 'Berat Badan di Atas Rentang Normal',
      ringkasan: `Untuk anak usia ${usiaBulan} bulan dengan berat ${formatNum(beratKg)} kg dan tinggi ${formatNum(tinggiCm, 1)} cm, proporsi berat badan cenderung lebih tinggi dibanding tinggi dan usianya.`,
      saranTindakan: [
        'Seimbangkan porsi makan harian serta batasi camilan manis atau tinggi gula berlebih.',
        'Ajak anak aktif bermain dan bergerak setiap hari agar berat dan tinggi tumbuh proporsional.',
        'Tetap lakukan penimbangan rutin setiap bulan untuk memantau kurva pertumbuhannya.',
      ],
    };
  }
  return {
    judul: 'Pertumbuhan Sehat & Seimbang',
    ringkasan: `Untuk anak usia ${usiaBulan} bulan dengan berat ${formatNum(beratKg)} kg dan tinggi ${formatNum(tinggiCm, 1)} cm, keseimbangan antara usia, berat, dan tinggi badan berada pada kategori Gizi Baik.`,
    saranTindakan: [
      'Pertahankan pola makan bergizi seimbang yang kaya protein hewani, sayur, dan buah setiap hari.',
      'Lanjutkan pemantauan rutin berat dan tinggi badan setiap bulan agar tetap di jalur normal.',
      'Pastikan kebutuhan tidur, imunisasi, dan kebersihan lingkungan anak selalu terjaga.',
    ],
  };
}

export function formatNum(num: number, decimals = 2): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}
