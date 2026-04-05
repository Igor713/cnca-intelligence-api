import OpenAI from "openai";
import { Injectable } from "@nestjs/common";
import { buildExamPrompt } from "./exam.prompt";
import { ExtractedExamDto } from "../exam/dtos/extracted-exam.dto";
import { examSchema } from "./exam.schema";

@Injectable()
export class OpenAIService {
  private openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  async analyzeStudentText(
    fileBuffer: Buffer,
    mimeType: string = "image/png",
    options: { retry: boolean } = { retry: false }
  ): Promise<ExtractedExamDto> {
    const base64Image = fileBuffer.toString("base64");
    const dataUrl = `data:${mimeType};base64,${base64Image}`;

    const response = await this.openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: buildExamPrompt(),
            },
            {
              type: "image_url",
              image_url: {
                url: dataUrl,
              },
            },
          ],
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: examSchema,
      },
      temperature: 0.2,
    });

    const jsonText = response.choices[0]?.message?.content;

    if (!jsonText) {
      throw new Error("LLM returned empty response");
    }

    return JSON.parse(jsonText) as ExtractedExamDto;
  }
}
