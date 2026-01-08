import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private points = 0;
  private history: any[] = [];
  private userProfile = {
    gender: '',
    age: '',
    cigarettes: '',
    quitDate: '', // YYYY-MM-DD
  };

  getHello(): string {
    return 'Hello World!';
  }

  getPoints(): number {
    return this.points;
  }

  addPoints(amount: number): number {
    this.points += amount;
    return this.points;
  }

  getProfile() {
    return {
      points: this.points,
      profile: this.userProfile,
      history: this.history,
    };
  }

  updateProfile(data: any) {
    this.userProfile = { ...this.userProfile, ...data };
    return this.userProfile;
  }

  addActivity(activity: any) {
    this.points += activity.points;
    this.history.unshift({
      ...activity,
      date: new Date(),
    });
    return { points: this.points, history: this.history };
  }
}
