import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('profile')
  getProfile() {
    return this.appService.getProfile();
  }

  @Post('profile')
  updateProfile(@Body() body: any) {
    return this.appService.updateProfile(body);
  }

  @Post('activity')
  addActivity(@Body() body: any) {
    return this.appService.addActivity(body);
  }

  @Get('points')
  getPoints(): { points: number } {
    return { points: this.appService.getPoints() };
  }
}
