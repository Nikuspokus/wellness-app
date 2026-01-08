import { Controller, Get, Query } from '@nestjs/common';
import { ResourcesService, Resource } from './resources.service';

@Controller('resources')
export class ResourcesController {
    constructor(private readonly resourcesService: ResourcesService) { }

    @Get()
    findAll(
        @Query('category') category?: string,
        @Query('type') type?: string,
    ): Resource[] {
        return this.resourcesService.findAll(category, type);
    }
}
