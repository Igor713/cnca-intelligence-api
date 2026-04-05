import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Exam {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  situacao_correcao: string;

  @Column("text")
  descricao_situacao: string;

  @Column({ type: "simple-json" })
  competencias: {
    registro_formal: {
      nivel: string | null;
      justificativa: string | null;
    };
    coerencia_tematica: {
      nivel: string | null;
      justificativa: string | null;
    };
    tipologia_textual: {
      nivel: string | null;
      justificativa: string | null;
    };
    coesao: {
      nivel: string | null;
      justificativa: string | null;
    };
  };

  @Column({ type: "simple-json" })
  dificuldades_identificadas: string[];

  @Column({ type: "simple-json" })
  intervencoes_pedagogicas: string[];

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt: Date;
}
