export type SituacaoCorrecao =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "I";

export type NivelCompetencia = "I" | "II" | "III" | "IV" | "V";

export class ExtractedExamDto {
  situacao_correcao: SituacaoCorrecao;
  descricao_situacao: string;

  competencias: {
    registro_formal: Competencia;
    coerencia_tematica: Competencia;
    tipologia_textual: Competencia;
    coesao: Competencia;
  };

  dificuldades_identificadas: string[];
  intervencoes_pedagogicas: string[];
}

type Competencia = {
  nivel: NivelCompetencia | null;
  justificativa: string | null;
};