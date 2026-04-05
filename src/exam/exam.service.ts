import {
  Injectable,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { OpenAIService } from "../ai/openai.service";
import { Exam } from "./entities/exam.entity";
import { ExtractedExamDto } from "./dtos/extracted-exam.dto";
import { GetExamsQueryDto } from "./dtos/get-exams-query.dto";

@Injectable()
export class ExamService {
  constructor(
    @InjectRepository(Exam)
    private readonly examRepository: Repository<Exam>,
    private readonly openAIService: OpenAIService,
  ) {}

  async processExam(file: Express.Multer.File): Promise<Exam> {
    if (!file) {
      throw new BadRequestException("Arquivo de imagem não enviado.");
    }

    const extractedData = await this.openAIService.analyzeStudentText(
      file.buffer,
      file.mimetype
    );

    this.validateExtractedData(extractedData);

    const examEntity = this.examRepository.create({
      situacao_correcao: extractedData.situacao_correcao,
      descricao_situacao: extractedData.descricao_situacao,
      competencias: extractedData.competencias,
      dificuldades_identificadas: extractedData.dificuldades_identificadas,
      intervencoes_pedagogicas: extractedData.intervencoes_pedagogicas,
    });

    return this.examRepository.save(examEntity);
  }

  private validateExtractedData(data: ExtractedExamDto) {
    if (!data) {
      throw new BadRequestException("Extração inválida pelo LLM.");
    }

    if (!data.situacao_correcao) {
      throw new BadRequestException(
        "Não foi possível identificar a situação de correção do texto."
      );
    }
  }

  async findAll(query: GetExamsQueryDto) {
    const { page = 1, limit = 10 } = query;

    const qb = this.examRepository.createQueryBuilder("exam");

    qb.orderBy("exam.createdAt", "DESC");

    qb.skip((page - 1) * limit).take(limit);

    const [data, totalItems] = await qb.getManyAndCount();

    const totalPages = Math.ceil(totalItems / limit);

    return {
      data,
      meta: {
        totalItems,
        itemCount: data.length,
        itemsPerPage: limit,
        totalPages,
        currentPage: page,
      },
    };
  }

  async getDashboard() {
    const result = await this.examRepository
      .createQueryBuilder("exam")
      .select("COUNT(exam.id)", "totalExams")
      .addSelect(
        "SUM(CASE WHEN exam.situacao_correcao = 'A' THEN 1 ELSE 0 END)",
        "totalNormais"
      )
      .addSelect(
        "SUM(CASE WHEN exam.situacao_correcao != 'A' THEN 1 ELSE 0 END)",
        "totalAnormais"
      )
      .getRawOne();

    return {
      totalExams: Number(result?.totalExams) || 0,
      totalNormais: Number(result?.totalNormais) || 0,
      totalAnormais: Number(result?.totalAnormais) || 0,
    };
  }
}
