import { Body, Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ResumesService } from './resumes.service';
const pdfModule = require('pdf-parse');
const pdfParse = pdfModule.PDFParse || pdfModule;

@Controller('resumes')
export class ResumesController {
    constructor(private readonly resumesService: ResumesService) { }

    @Post('analyze')
    @UseInterceptors(FileInterceptor('file'))
    async analyzeResume(
        @UploadedFile() file: Express.Multer.File,
        @Body() body: { textContent?: string, jobRole?: string }
    ) {
        let contentToAnalyze = body.textContent || '';

        // If a PDF file was uploaded, parse its text
        if (file && file.mimetype === 'application/pdf') {
            try {
                const pdfData = await pdfParse(file.buffer);
                contentToAnalyze = pdfData.text;
                console.log("Successfully extracted text from PDF.");
            } catch (error) {
                console.error("Failed to parse PDF:", error);
            }
        }

        return this.resumesService.analyze(contentToAnalyze, body.jobRole);
    }

    @Post('chat')
    async chat(@Body() body: { message: string, history?: any[] }) {
        return this.resumesService.chat(body.message, body.history);
    }
}
