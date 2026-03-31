import { Controller, Get, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Get()
    getTasks() {
        return this.tasksService.findAll();
    }

    @Get(':id')
    getTaskById(@Param('id') id: string) {
        return this.tasksService.findOne(+id);
    }
}
