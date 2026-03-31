import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ResumesModule } from './resumes/resumes.module';
import { RoadmapsModule } from './roadmaps/roadmaps.module';
import { TasksController } from './tasks/tasks.controller';
import { TasksService } from './tasks/tasks.service';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root', // ⚠️ Change to your MySQL password if you have one
      database: 'skillbridge',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Note: Auto-creates tables. Recommended for dev only.
    }),
    ResumesModule,
    RoadmapsModule,
    AuthModule,
    TasksModule
  ],
  controllers: [AppController, TasksController],
  providers: [AppService, TasksService],
})
export class AppModule { }
