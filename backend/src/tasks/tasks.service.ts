import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
    private readonly mockTasks = [
        {
            id: 1,
            title: 'Integrate Stripe API',
            description: 'Implement a basic payment flow using Stripe.',
            reward: '$50',
            difficulty: 'Intermediate',
            skills: ['Node.js', 'Stripe API'],
        },
        {
            id: 2,
            title: 'UI Redesign for Dashboard',
            description: 'Convert a Figma design to a responsive React dashboard.',
            reward: '$80',
            difficulty: 'Hard',
            skills: ['React', 'Tailwind CSS'],
        },
        {
            id: 3,
            title: 'Python Script for Data Scraping',
            description: 'Write a script to scrape product data from Amazon.',
            reward: '$40',
            difficulty: 'Beginner',
            skills: ['Python', 'BeautifulSoup'],
        },
    ];

    findAll() {
        return this.mockTasks;
    }

    findOne(id: number) {
        return this.mockTasks.find(task => task.id === id);
    }
}
