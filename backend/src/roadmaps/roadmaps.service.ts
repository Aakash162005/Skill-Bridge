import { Injectable } from '@nestjs/common';

@Injectable()
export class RoadmapsService {
    private readonly mockResources = {
        'React': 'https://react.dev/learn',
        'NestJS': 'https://docs.nestjs.com',
        'PostgreSQL': 'https://www.postgresqltutorial.com',
        'Docker': 'https://docs.docker.com/get-started',
        'AWS': 'https://aws.amazon.com/getting-started',
        'Python': 'https://docs.python.org/3/tutorial/',
        'PyTorch': 'https://pytorch.org/tutorials/',
        'LLMs': 'https://huggingface.co/learn/llm-course',
    };

    generate(gaps: string[]) {
        return gaps.map((gap, index) => ({
            step: index + 1,
            title: `Master ${gap}`,
            description: `Complete the ${gap} module and build a simple project to verify your skill.`,
            resource: this.mockResources[gap] || 'https://www.google.com/search?q=' + gap,
        }));
    }
}
