import { Component, computed, effect, inject, PLATFORM_ID, signal } from '@angular/core';
import { Activity, ActivityType } from '../model/activite.model';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-activites',
  imports: [FormsModule],
  templateUrl: './activites.html',
  styleUrl: './activites.css',
})
export class Activites {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  activityName = signal('');
  activityType = signal<ActivityType>('SPORT');
  activityValue = signal<number>(0);

  activities = signal<Activity[]>(this.loadActivities());

  totalCalories = computed(() =>
    this.activities()
      .filter((activity) => activity.type === 'SPORT')
      .reduce((total, activity) => total + activity.value, 0)
  );

  totalWater = computed(() =>
    this.activities()
      .filter((activity) => activity.type === 'HYDRATATION')
      .reduce((total, activity) => total + activity.value, 0)
  );

  remainingCalories = computed(() => 2000 - this.totalCalories());

  healthGoalReached = computed(() =>
    this.totalWater() >= 1500 && this.totalCalories() > 500
  );

  dehydrationWarning = computed(() => this.totalWater() < 1500);

  constructor() {
    effect(() => {
      if (this.isBrowser) {
        localStorage.setItem('fit-track-activities', JSON.stringify(this.activities()));
      }
    });
  }

  addActivity() {
    if (!this.activityName().trim() || this.activityValue() <= 0) {
      return;
    }

    const newActivity: Activity = {
      id: Date.now(),
      name: this.activityName(),
      type: this.activityType(),
      value: this.activityValue(),
      createdAt: new Date().toLocaleTimeString(),
    };

    this.activities.update((current) => [newActivity, ...current]);

    this.activityName.set('');
    this.activityType.set('SPORT');
    this.activityValue.set(0);
  }

  private loadActivities(): Activity[] {
    if (!this.isBrowser) {
      return [];
    }

    const data = localStorage.getItem('fit-track-activities');
    return data ? JSON.parse(data) : [];
  }
}
