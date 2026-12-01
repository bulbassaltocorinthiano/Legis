// Trilhas especiais: roteiros de leitura montados à mão para uma prova específica.
// Diferente da trilha comum (o usuário escolhe normas e tempo e o Legis divide), aqui cada dia
// tem trechos escolhidos a dedo, um tema, os itens do edital que cobre e um resumo dos conceitos.

export interface PresetReading {
  /** chave da norma no catálogo, ex.: "LEI-9784-1999" */
  norm: string;
  /** primeiro e último artigo do trecho (chave do leitor: "5", "8-A", "4-C"); omitidos = norma inteira */
  from?: string;
  to?: string;
}

export interface PresetConcept {
  title: string;
  /** explicação em texto corrido; pode ter parágrafos separados por linha em branco */
  text: string;
  /** base legal citada */
  base?: string;
}

/** Item no estilo Cebraspe (certo ou errado), com gabarito comentado. */
export interface PresetCE {
  stmt: string;
  ok: boolean;
  why: string;
}

export interface PresetDay {
  /** data sugerida (AAAA-MM-DD, horário de Brasília) */
  date: string;
  kind: "leitura" | "revisao" | "questionario";
  title: string;
  /** itens do edital que o dia cobre */
  edital: string[];
  readings: PresetReading[];
  concepts: PresetConcept[];
  ce?: PresetCE[];
  /** dias (número do dia no roteiro) cobertos pelo questionário ou pela revisão */
  reviewOf?: number[];
}

export interface TrailPreset {
  slug: string;
  title: string;
  subtitle: string;
  /** data da prova (AAAA-MM-DD) */
  examDate: string;
  examLabel: string;
  pace: "atenta" | "normal" | "dinamica";
  intro: string;
  days: PresetDay[];
  /** artigos marcados como de maior incidência no material comentado do próprio usuário, por norma */
  highlights: Record<string, string[]>;
  highlightsLabel: string;
  /** artigos citados nominalmente no edital, por norma */
  editalArticles: Record<string, string[]>;
}
