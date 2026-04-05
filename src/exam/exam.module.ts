import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Exam } from "./entities/exam.entity";
import { OpenAIService } from "src/ai/openai.service";
import { ExamController } from "./exam.controller";
import { ExamService } from "./exam.service";

@Module({
  imports: [TypeOrmModule.forFeature([Exam])],
  controllers: [ExamController],
  providers: [ExamService, OpenAIService],
})
export class ExamModule {}
