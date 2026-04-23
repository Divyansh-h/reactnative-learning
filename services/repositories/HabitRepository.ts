import { where, orderBy, QueryConstraint } from 'firebase/firestore';
import { BaseRepository } from './BaseRepository';

export interface Habit {
  id: string;
  title: string;
  category: string;
  isCompletedToday: boolean;
  streakCount: number;
  createdAt: any;
}

export class HabitRepository extends BaseRepository<Habit> {
  constructor(userId: string) {
    super(userId, 'habits');
  }

  /** Toggle a habit's completion status and adjust its streak */
  async toggleCompletion(id: string, currentStatus: boolean, currentStreak: number): Promise<void> {
    const newStatus = !currentStatus;
    const newStreak = newStatus ? currentStreak + 1 : Math.max(0, currentStreak - 1);

    await this.update(id, {
      isCompletedToday: newStatus,
      streakCount: newStreak,
    });
  }

  /** Reset all habits' daily completion flag (for a new-day cron or on-open check) */
  async resetDailyStreaks(): Promise<void> {
    const habits = await this.getAll();
    const resets = habits
      .filter(h => h.isCompletedToday)
      .map(h => this.update(h.id, { isCompletedToday: false }));
    await Promise.all(resets);
  }

  /** Get habits filtered by category */
  async getByCategory(category: string): Promise<Habit[]> {
    return this.getAll(where('category', '==', category));
  }
}
