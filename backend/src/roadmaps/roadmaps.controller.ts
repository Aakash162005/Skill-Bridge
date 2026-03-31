import { Body, Controller, Post } from '@nestjs/common';
import { RoadmapsService } from './roadmaps.service';

@Controller('roadmaps')
export class RoadmapsController {
    constructor(private readonly roadmapsService: RoadmapsService) { }

    @Post('generate')
    generateRoadmap(@Body() body: { gaps: string[] }) {
        return this.roadmapsService.generate(body.gaps);
    }
}
