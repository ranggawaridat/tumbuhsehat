import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { StuntingDefuzzificationChart } from './components/charts/StuntingDefuzzificationChart';
import { StuntingMembershipChart } from './components/charts/StuntingMembershipChart';
import { StatusGiziKey } from './types/stunting';
import {
  calculateStuntingTsukamoto,
  DEFAULT_STUNTING_PARAMETERS,
  DEFAULT_STUNTING_RULES,
  formatNum,
  getExpertScreeningAdvice,
  getUniverseBounds,
} from './utils/stuntingFuzzy';

const STATUS_STYLE: Record<StatusGiziKey, { text: string; bg: string; border: string }> = {
  kurang: { text: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
  baik: { text: 'text-green-700', bg: 'bg-green-50', border: 'border-green-200' },
  lebih: { text: 'text-amber-800', bg: 'bg-amber-50', border: 'border-amber-200' },
};

export default function App() {
  const params = DEFAULT_STUNTING_PARAMETERS;
  const rules = DEFAULT_STUNTING_RULES;

  // Clean empty initial state (no dummy data)
  const [usiaStr, setUsiaStr] = useState<string>('');
  const [beratStr, setBeratStr] = useState<string>('');
  const [tinggiStr, setTinggiStr] = useState<string>('');
  const [showMathDetail, setShowMathDetail] = useState<boolean>(false);
  const [copiedDoi, setCopiedDoi] = useState<boolean>(false);

  const handleCopyDoi = async () => {
    try {
      await navigator.clipboard.writeText('https://doi.org/10.51903/informatika.v6i1.1611');
      setCopiedDoi(true);
      window.setTimeout(() => setCopiedDoi(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const usiaBounds = useMemo(() => getUniverseBounds(Object.values(params.usia)), [params.usia]);
  const beratBounds = useMemo(() => getUniverseBounds(Object.values(params.berat)), [params.berat]);
  const tinggiBounds = useMemo(() => getUniverseBounds(Object.values(params.tinggi)), [params.tinggi]);

  const parsedUsia = usiaStr.trim() === '' ? null : Number(usiaStr);
  const parsedBerat = beratStr.trim() === '' ? null : Number(beratStr);
  const parsedTinggi = tinggiStr.trim() === '' ? null : Number(tinggiStr);

  const validUsia = parsedUsia !== null && !Number.isNaN(parsedUsia) && parsedUsia > 0 ? parsedUsia : null;
  const validBerat = parsedBerat !== null && !Number.isNaN(parsedBerat) && parsedBerat > 0 ? parsedBerat : null;
  const validTinggi = parsedTinggi !== null && !Number.isNaN(parsedTinggi) && parsedTinggi > 0 ? parsedTinggi : null;

  const isComplete = validUsia !== null && validBerat !== null && validTinggi !== null;

  const result = useMemo(() => {
    if (!isComplete) return null;
    return calculateStuntingTsukamoto(validUsia, validBerat, validTinggi, params, rules);
  }, [isComplete, validUsia, validBerat, validTinggi, params, rules]);

  const guidance = useMemo(() => {
    if (!isComplete || !result) return null;
    return getExpertScreeningAdvice(result.statusGizi, validUsia, validBerat, validTinggi);
  }, [isComplete, result, validUsia, validBerat, validTinggi]);

  const hasAnyInput = usiaStr !== '' || beratStr !== '' || tinggiStr !== '';

  const handleReset = () => {
    setUsiaStr('');
    setBeratStr('');
    setTinggiStr('');
    setShowMathDetail(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto h-full flex items-center justify-between gap-8">
          {/* Zone 1: Brand Title */}
          <a
            href="#skrining"
            className="font-display font-bold text-lg tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            TumbuhSehat
          </a>

          {/* Zone 2: Concise Anchor Nav Links */}
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Navigasi utama">
            <a href="#skrining" className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0">
              Skrining
            </a>
            <a href="#grafik" className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0">
              Grafik Fuzzy
            </a>
            <a href="#cara-kerja" className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0">
              Cara Kerja
            </a>
            <a href="#jurnal" className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0">
              Landasan Jurnal
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <a
            href="#skrining"
            className="px-4 py-2 text-xs font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Cek Status Gizi
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* SECTION 1: HERO & SKRINING MANDIRI */}
        <section id="skrining" className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-10 pb-12 space-y-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-teal-700">
              Skrining Status Gizi Balita Usia 12–60 Bulan · Metode Fuzzy Tsukamoto
            </p>
            <h1
              className="font-display font-bold text-slate-900 tracking-tight mt-2 text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)', lineHeight: 1.15 }}
            >
              Ketahui Status Gizi &amp; Risiko Stunting Anak Secara Mandiri
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed max-w-2xl">
              Masukkan usia, berat badan, dan tinggi badan anak Anda di bawah ini. Sistem akan menilai kondisi gizi secara langsung beserta grafik pertumbuhan yang mudah dipahami.
            </p>
          </div>

          {/* 2-Column Split: Form Left + Result Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Self-Screening Form */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-slate-900">
                    Masukkan Data Anak
                  </h2>
                  {hasAnyInput && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset
                    </button>
                  )}
                </div>

                {/* Input 1: Usia */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="inp-usia" className="font-semibold text-slate-800">
                      Usia Anak (Bulan)
                    </label>
                    <span className="text-slate-400 font-mono">12 – 60 bln</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      id="inp-usia"
                      type="number"
                      min={1}
                      max={72}
                      step={1}
                      placeholder="Contoh: 24"
                      value={usiaStr}
                      onChange={(e) => setUsiaStr(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono font-semibold tabular-nums bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:bg-white"
                    />
                    <span className="text-xs text-slate-500 w-9 shrink-0">bulan</span>
                  </div>
                  <input
                    type="range"
                    min={usiaBounds.min}
                    max={usiaBounds.max}
                    step={1}
                    value={validUsia ?? usiaBounds.min}
                    onChange={(e) => setUsiaStr(e.target.value)}
                    aria-label="Geser usia anak dalam bulan"
                    className="w-full stunting-slider"
                  />
                </div>

                {/* Input 2: Berat Badan */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="inp-berat" className="font-semibold text-slate-800">
                      Berat Badan (Kilogram)
                    </label>
                    <span className="text-slate-400 font-mono">6 – 22 kg</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      id="inp-berat"
                      type="number"
                      min={1}
                      max={40}
                      step={0.1}
                      placeholder="Contoh: 12.5"
                      value={beratStr}
                      onChange={(e) => setBeratStr(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono font-semibold tabular-nums bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:bg-white"
                    />
                    <span className="text-xs text-slate-500 w-9 shrink-0">kg</span>
                  </div>
                  <input
                    type="range"
                    min={beratBounds.min}
                    max={beratBounds.max}
                    step={0.1}
                    value={validBerat ?? beratBounds.min}
                    onChange={(e) => setBeratStr(e.target.value)}
                    aria-label="Geser berat badan dalam kilogram"
                    className="w-full stunting-slider"
                  />
                </div>

                {/* Input 3: Tinggi Badan */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="inp-tinggi" className="font-semibold text-slate-800">
                      Tinggi / Panjang Badan (Cm)
                    </label>
                    <span className="text-slate-400 font-mono">65 – 115 cm</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      id="inp-tinggi"
                      type="number"
                      min={40}
                      max={140}
                      step={0.1}
                      placeholder="Contoh: 88.5"
                      value={tinggiStr}
                      onChange={(e) => setTinggiStr(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono font-semibold tabular-nums bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:bg-white"
                    />
                    <span className="text-xs text-slate-500 w-9 shrink-0">cm</span>
                  </div>
                  <input
                    type="range"
                    min={tinggiBounds.min}
                    max={tinggiBounds.max}
                    step={0.5}
                    value={validTinggi ?? tinggiBounds.min}
                    onChange={(e) => setTinggiStr(e.target.value)}
                    aria-label="Geser tinggi badan dalam sentimeter"
                    className="w-full stunting-slider"
                  />
                </div>
              </div>

              {result &&
                (result.outOfRangeWarnings.usiaOut ||
                  result.outOfRangeWarnings.beratOut ||
                  result.outOfRangeWarnings.tinggiOut) && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2 text-xs text-amber-900">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      Angka yang dimasukkan berada di luar rentang balita umum (12–60 bln, 6–22 kg, 65–115 cm). Hasil tetap dihitung menggunakan batas terdekat.
                    </span>
                  </div>
                )}
            </div>

            {/* Right: Result Card (Empty State vs Live Result) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
              {!result || !guidance ? (
                <div className="flex-1 flex flex-col justify-center py-8 px-2 space-y-4">
                  <div className="text-xs font-semibold text-teal-700">
                    Hasil Skrining Status Gizi
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Lengkapi 3 ukuran anak untuk melihat hasil analisis
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
                    Setelah Anda mengisi <strong>usia</strong>, <strong>berat badan</strong>, dan <strong>tinggi badan</strong> di sebelah kiri (atau menggeser grafik di bawah), halaman ini akan langsung menampilkan:
                  </p>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>Skor status gizi (1–100) beserta kategori: Gizi Kurang, Gizi Baik, atau Gizi Lebih</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>Saran praktis langkah perawatan dan pemantauan gizi untuk orang tua</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>Posisi pertumbuhan anak pada grafik kurva penilaian Fuzzy Tsukamoto</span>
                    </li>
                  </ul>
                </div>
              ) : (
                <>
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-medium text-slate-500">
                          Hasil Analisis Status Gizi Anak
                        </div>
                        <div className="mt-1.5 flex items-baseline gap-3">
                          <span className="font-display text-4xl sm:text-5xl font-bold text-slate-900 tabular-nums">
                            {result.zRaw !== null ? formatNum(result.zRaw) : '—'}
                          </span>
                          {result.statusGizi && (
                            <span
                              className={`px-3 py-1 rounded-md text-xs font-semibold border ${
                                STATUS_STYLE[result.statusGizi].bg
                              } ${STATUS_STYLE[result.statusGizi].text} ${
                                STATUS_STYLE[result.statusGizi].border
                              }`}
                            >
                              {result.statusLabel}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right text-xs text-slate-500 font-mono tabular-nums">
                        <div>Usia {validUsia} bln</div>
                        <div>
                          {formatNum(validBerat!)} kg · {formatNum(validTinggi!, 1)} cm
                        </div>
                      </div>
                    </div>

                    {/* Visual 1-100 Bar */}
                    <div className="space-y-1.5">
                      <div className="relative h-3 rounded-full overflow-hidden flex">
                        <div className="w-1/2 bg-red-500/85" />
                        <div className="w-[30%] bg-green-600/85" />
                        <div className="w-[20%] bg-amber-500/85" />
                      </div>
                      {result.zRaw !== null && (
                        <div className="relative h-4">
                          <div
                            className="absolute -top-1 -translate-x-1/2 flex flex-col items-center transition-all duration-150"
                            style={{ left: `${Math.max(2, Math.min(98, result.zRaw))}%` }}
                          >
                            <div className="w-2.5 h-2.5 rotate-45 bg-slate-900 border border-white" />
                          </div>
                        </div>
                      )}
                      <div className="flex justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                        <span>1 · Gizi Kurang</span>
                        <span>50 · Gizi Baik</span>
                        <span>80 · Gizi Lebih · 100</span>
                      </div>
                    </div>

                    {/* Plain-Language Guidance */}
                    <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-lg space-y-2.5">
                      <div className="text-sm font-semibold text-slate-900">
                        {guidance.judul}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {guidance.ringkasan}
                      </p>
                      <ul className="space-y-1.5 pt-1">
                        {guidance.saranTindakan.map((saran, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                            <span>{saran}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Collapsible Optional Academic Detail */}
                  <div className="border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => setShowMathDetail((v) => !v)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:text-teal-800 cursor-pointer"
                    >
                      {showMathDetail ? (
                        <>
                          Sembunyikan rincian hitungan Fuzzy Tsukamoto
                          <ChevronUp className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          Lihat rincian hitungan Fuzzy Tsukamoto ({result.activeEvaluations.length} aturan aktif)
                          <ChevronDown className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    {showMathDetail && (
                      <div className="mt-3 overflow-x-auto border border-slate-200 rounded-lg">
                        <table className="w-full text-[11px] text-left border-collapse font-mono tabular-nums">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-sans">
                              <th className="py-2 px-2.5 font-medium">Aturan</th>
                              <th className="py-2 px-2.5 font-medium">Kondisi</th>
                              <th className="py-2 px-2.5 font-medium text-right">Bobot α</th>
                              <th className="py-2 px-2.5 font-medium text-right">Nilai z</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {result.activeEvaluations.map((ev) => (
                              <tr key={ev.rule.id}>
                                <td className="py-1.5 px-2.5 font-semibold text-slate-900">{ev.rule.id}</td>
                                <td className="py-1.5 px-2.5 font-sans text-slate-600">
                                  {params.usia[ev.rule.usia].plainLabel}, {params.berat[ev.rule.berat].plainLabel}, {params.tinggi[ev.rule.tinggi].plainLabel} →{' '}
                                  <strong>{params.statusGizi[ev.rule.statusGizi].label}</strong>
                                </td>
                                <td className="py-1.5 px-2.5 text-right">{ev.alpha.toFixed(3)}</td>
                                <td className="py-1.5 px-2.5 text-right font-semibold text-teal-700">
                                  {formatNum(ev.z)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot>
                            <tr className="bg-slate-50 border-t border-slate-200 font-semibold text-slate-900">
                              <td colSpan={2} className="py-2 px-2.5 font-sans">
                                Rata-rata Terbobot Z = Σ(α·z) / Σα
                              </td>
                              <td className="py-2 px-2.5 text-right">{result.sumAlpha.toFixed(3)}</td>
                              <td className="py-2 px-2.5 text-right text-teal-700">
                                {result.zRaw !== null ? formatNum(result.zRaw) : '—'}
                              </td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 2: GRAFIK VISUAL PENILAIAN FUZZY */}
        <section id="grafik" className="bg-white border-y border-slate-200 py-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Visualisasi Grafik Penilaian Fuzzy Tsukamoto
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Grafik di bawah memperlihatkan seberapa cocok ukuran anak Anda dengan tiap kategori (Kurang, Normal, Lebih) tanpa batasan angka yang kaku. Anda juga bisa menggeser langsung titik di grafik untuk simulasi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <StuntingMembershipChart
                title="Grafik Usia Anak"
                subtitle="Kelompok fase usia balita (12–60 bulan)"
                unitLabel="bln"
                sets={Object.values(params.usia)}
                currentValue={validUsia}
                step={1}
                decimals={0}
                onChangeValue={(v) => setUsiaStr(String(v))}
              />
              <StuntingMembershipChart
                title="Grafik Berat Badan"
                subtitle="Posisi berat badan terhadap rentang normal"
                unitLabel="kg"
                sets={Object.values(params.berat)}
                currentValue={validBerat}
                step={0.1}
                decimals={1}
                onChangeValue={(v) => setBeratStr(String(v))}
              />
              <StuntingMembershipChart
                title="Grafik Tinggi Badan"
                subtitle="Posisi tinggi badan terhadap kelompok pertumbuhan"
                unitLabel="cm"
                sets={Object.values(params.tinggi)}
                currentValue={validTinggi}
                step={0.5}
                decimals={1}
                onChangeValue={(v) => setTinggiStr(String(v))}
              />
            </div>

            <StuntingDefuzzificationChart
              statusParams={params.statusGizi}
              result={result}
            />
          </div>
        </section>

        {/* SECTION 3: CARA KERJA SEDERHANA */}
        <section id="cara-kerja" className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 space-y-6">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Bagaimana Cara Kerja Sistem Ini?
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Metode Fuzzy Tsukamoto meniru cara penilaian ahli gizi dengan mempertimbangkan transisi halus antar kategori pertumbuhan anak.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
              <div className="font-mono text-xs font-semibold text-teal-700">01. Ukur &amp; Input</div>
              <h3 className="text-base font-bold text-slate-900">
                Tiga Data Antropometri Dasar
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Anda cukup memasukkan usia (bulan), berat badan (kg), dan tinggi badan (cm) sesuai hasil timbangan terbaru di rumah atau Posyandu.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
              <div className="font-mono text-xs font-semibold text-teal-700">02. Penilaian Luwes</div>
              <h3 className="text-base font-bold text-slate-900">
                Mencocokkan Grafik &amp; Aturan
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Sistem melihat posisi anak pada grafik usia, berat, dan tinggi lalu mencocokkannya dengan 27 aturan pakar untuk menghasilkan nilai bobot tiap kondisi.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
              <div className="font-mono text-xs font-semibold text-teal-700">03. Skor &amp; Saran</div>
              <h3 className="text-base font-bold text-slate-900">
                Keputusan Skala 1–100
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Semua aturan yang cocok digabungkan menjadi skor akhir (1–50 Gizi Kurang, 50–80 Gizi Baik, 80–100 Gizi Lebih) beserta panduan langkah selanjutnya.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: LANDASAN JURNAL ILMIAH */}
        <section id="jurnal" className="bg-white border-t border-slate-200 py-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Landasan Jurnal Ilmiah
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Rumus perhitungan status gizi pada laman ini mengacu pada penelitian ilmiah yang telah dipublikasikan mengenai deteksi risiko stunting balita berbasis metode Fuzzy Tsukamoto.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Jurnal Teknik Informatika dan Multimedia (JTIM) · Vol. 6, No. 1, Mei 2026</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    Perancangan Aplikasi Sistem Monitoring Stunting di Puskesmas Pamulang Menggunakan Metode Fuzzy Tsukamoto Berbasis Web
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Penulis: <strong className="font-semibold text-slate-800">Wawan Setiawan</strong> &amp; <strong className="font-semibold text-slate-800">Intan Kumalasari</strong> · Program Studi Teknik Informatika, Fakultas Ilmu Komputer, Universitas Pamulang
                  </p>
                </div>

                <div className="text-xs font-mono text-slate-500 tabular-nums space-y-0.5 sm:text-right">
                  <div>Hal. 325 – 337</div>
                  <div>p-ISSN: 2808-909X</div>
                  <div>e-ISSN: 2798-2505</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-200/80 text-xs text-slate-600">
                <div className="bg-white border border-slate-200/80 rounded-lg p-3.5 space-y-1">
                  <div className="font-semibold text-slate-800">Variabel Acuan</div>
                  <p>Usia (12–60 bulan), Berat Badan (6–22 kg), dan Tinggi Badan (65–115 cm) sebagai dasar evaluasi antropometri.</p>
                </div>
                <div className="bg-white border border-slate-200/80 rounded-lg p-3.5 space-y-1">
                  <div className="font-semibold text-slate-800">Metode Inferensi</div>
                  <p>Fuzzy Tsukamoto dengan operator MIN untuk bobot aturan (α) dan defuzzifikasi rata-rata terbobot untuk skor akhir.</p>
                </div>
                <div className="bg-white border border-slate-200/80 rounded-lg p-3.5 space-y-1">
                  <div className="font-semibold text-slate-800">Ambang Kategori (1–100)</div>
                  <p>1–50 dikategorikan Gizi Kurang, 50–80 Gizi Baik, dan 80–100 Gizi Lebih sesuai standar interpretasi jurnal.</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://doi.org/10.51903/informatika.v6i1.1611"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                >
                  <span>Buka DOI Jurnal (10.51903/informatika.v6i1.1611)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyDoi}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  {copiedDoi ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-700" />
                      <span className="text-teal-700">Tautan DOI Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>Salin DOI</span>
                    </>
                  )}
                </button>

                <a
                  href="http://journal.politeknik-pratama.ac.id/index.php/JTIM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  <span>Portal Resmi Jurnal (JTIM)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-6 px-4 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="font-semibold text-slate-800">
            TumbuhSehat · Skrining Mandiri Status Gizi &amp; Stunting Balita
          </div>
          <p className="max-w-xl text-slate-400">
            Alat bantu skrining awal berbasis metode Fuzzy Tsukamoto. Untuk diagnosis medis resmi, tetap konsultasikan dengan dokter, bidan, atau tenaga gizi Puskesmas.
          </p>
        </div>
      </footer>
    </div>
  );
}
