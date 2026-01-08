import { Injectable } from '@nestjs/common';

export interface Resource {
    id: string;
    title: string;
    type: 'PODCAST' | 'ARTICLE';
    category: 'SMOKE' | 'EAT' | 'MOVE';
    url: string;
    imageUrl?: string;
    duration?: number;
}

@Injectable()
export class ResourcesService {
    private resources: Resource[] = [
        {
            id: '1',
            title: 'Breathing Techniques for Cravings',
            type: 'ARTICLE',
            category: 'SMOKE',
            url: 'https://example.com/breathing',
            duration: 5,
        },
        {
            id: '2',
            title: 'The Benefits of Walking',
            type: 'PODCAST',
            category: 'MOVE',
            url: 'https://example.com/walking-podcast',
            duration: 15,
        },
        {
            id: '3',
            title: 'Healthy Snacking 101',
            type: 'ARTICLE',
            category: 'EAT',
            url: 'https://example.com/snacking',
            duration: 3,
        },
        {
            id: '4',
            title: 'Motivation Monday',
            type: 'PODCAST',
            category: 'MOVE',
            url: 'https://example.com/motivation',
            duration: 10,
        },
    ];

    findAll(category?: string, type?: string): Resource[] {
        return this.resources.filter((resource) => {
            let matches = true;
            if (category && resource.category !== category) {
                matches = false;
            }
            if (type && resource.type !== type) {
                matches = false;
            }
            return matches;
        });
    }
}
