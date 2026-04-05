import {
  BadRequestException,
  Controller,
  Get,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ExamService } from "./exam.service";
import { Exam } from "./entities/exam.entity";
import { GetExamsQueryDto } from "./dtos/get-exams-query.dto";

@Controller("exam")
export class ExamController {
  constructor(private readonly examService: ExamService) {}

  @Post("upload")
  @UseInterceptors(
    FileInterceptor("file", {
      limits: {
        fileSize: 5 * 1024 * 1024,
      },
      fileFilter: (req, file, callback) => {
        if (file.mimetype !== "image/png" && file.mimetype !== "image/jpeg") {
          return callback(
            new BadRequestException("Apenas imagens PNG ou JPEG são permitidas"),
            false,
          );
        }
        callback(null, true);
      },
    }),
  )
  async uploadExam(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<Exam> {
    if (!file) {
      throw new BadRequestException("Nenhum arquivo enviado.");
    }
    return this.examService.processExam(file);
  }

  @Get()
  findAll(@Query() query: GetExamsQueryDto) {
    return this.examService.findAll(query);
  }

  @Get("dashboard")
  getDashboard() {
    return this.examService.getDashboard();
  }
}
