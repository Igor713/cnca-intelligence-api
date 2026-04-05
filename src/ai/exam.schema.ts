export const examSchema = {
  name: "testExtraction",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    required: [
      "situacao_correcao",
      "descricao_situacao",
      "competencias",
      "dificuldades_identificadas",
      "intervencoes_pedagogicas",
    ],
    properties: {
      situacao_correcao: {
        type: "string",
        enum: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
      },
      descricao_situacao: {
        type: "string",
      },
      competencias: {
        type: "object",
        additionalProperties: false,
        required: [
          "registro_formal",
          "coerencia_tematica",
          "tipologia_textual",
          "coesao",
        ],
        properties: {
          registro_formal: {
            type: "object",
            additionalProperties: false,
            required: ["nivel", "justificativa"],
            properties: {
              nivel: {
                type: ["string", "null"],
                enum: ["I", "II", "III", "IV", "V", null],
              },
              justificativa: { type: ["string", "null"] },
            },
          },
          coerencia_tematica: {
            type: "object",
            additionalProperties: false,
            required: ["nivel", "justificativa"],
            properties: {
              nivel: {
                type: ["string", "null"],
                enum: ["I", "II", "III", "IV", "V", null],
              },
              justificativa: { type: ["string", "null"] },
            },
          },
          tipologia_textual: {
            type: "object",
            additionalProperties: false,
            required: ["nivel", "justificativa"],
            properties: {
              nivel: {
                type: ["string", "null"],
                enum: ["I", "II", "III", "IV", "V", null],
              },
              justificativa: { type: ["string", "null"] },
            },
          },
          coesao: {
            type: "object",
            additionalProperties: false,
            required: ["nivel", "justificativa"],
            properties: {
              nivel: {
                type: ["string", "null"],
                enum: ["I", "II", "III", "IV", "V", null],
              },
              justificativa: { type: ["string", "null"] },
            },
          },
        },
      },
      dificuldades_identificadas: {
        type: "array",
        items: {
          type: "string",
        },
      },
      intervencoes_pedagogicas: {
        type: "array",
        items: {
          type: "string",
        },
      },
    },
  },
};