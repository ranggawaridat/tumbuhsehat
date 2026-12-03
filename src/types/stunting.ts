export type UsiaSetKey = 'muda' | 'sedang' | 'tua';
export type BeratSetKey = 'kurang' | 'normal' | 'lebih';
export type TinggiSetKey = 'pendek' | 'sedang' | 'tinggi';
export type StatusGiziKey = 'kurang' | 'baik' | 'lebih';

export type MembershipShape = 'left' | 'triangle' | 'right';

export interface FuzzySetParam<K extends string = string> {
  key: K;
  label: string;
  plainLabel: string;
  shape: MembershipShape;
  a: number;
  b: number;
  c: number;
  color: string;
}

export interface StuntingFuzzyParameters {
  usia: Record<UsiaSetKey, FuzzySetParam<UsiaSetKey>>;
  berat: Record<BeratSetKey, FuzzySetParam<BeratSetKey>>;
  tinggi: Record<TinggiSetKey, FuzzySetParam<TinggiSetKey>>;
  statusGizi: Record<StatusGiziKey, FuzzySetParam<StatusGiziKey>>;
}

export interface StuntingFuzzyRule {
  id: string;
  usia: UsiaSetKey;
  berat: BeratSetKey;
  tinggi: TinggiSetKey;
  statusGizi: StatusGiziKey;
}

export interface StuntingRuleEvaluation {
  rule: StuntingFuzzyRule;
  muUsia: number;
  muBerat: number;
  muTinggi: number;
  alpha: number;
  z: number;
  alphaZ: number;
  isActive: boolean;
}

export interface StuntingCalculationResult {
  inputUsia: number;
  inputBerat: number;
  inputTinggi: number;
  muUsia: Record<UsiaSetKey, number>;
  muBerat: Record<BeratSetKey, number>;
  muTinggi: Record<TinggiSetKey, number>;
  evaluations: StuntingRuleEvaluation[];
  activeEvaluations: StuntingRuleEvaluation[];
  sumAlpha: number;
  sumAlphaZ: number;
  zRaw: number | null;
  statusGizi: StatusGiziKey | null;
  statusLabel: string;
  outOfRangeWarnings: {
    usiaOut: boolean;
    beratOut: boolean;
    tinggiOut: boolean;
  };
}

export interface ExpertGuidance {
  judul: string;
  ringkasan: string;
  saranTindakan: string[];
}
