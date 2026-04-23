import { where, orderBy } from 'firebase/firestore';
import { BaseRepository } from './BaseRepository';

export type MoodType = 'happy' | 'neutral' | 'sad' | 'tired';

export interface JournalEntry {
  id: string;
  mood: MoodType;
  text: string;
  createdAt: any;
}

export class JournalRepository extends BaseRepository<JournalEntry> {
  constructor(userId: string) {
    super(userId, 'journal');
  }

  /** Get journal entries ordered by date (newest first) */
  async getAllOrdered(): Promise<JournalEntry[]> {
    return this.getAll(orderBy('createdAt', 'desc'));
  }

  /** Listen to journal entries in real-time, ordered by date */
  listenOrdered(
    callback: (items: JournalEntry[]) => void,
    onError?: (error: Error) => void
  ) {
    return this.listen(callback, onError, orderBy('createdAt', 'desc'));
  }

  /** Get entries filtered by mood */
  async getByMood(mood: MoodType): Promise<JournalEntry[]> {
    return this.getAll(where('mood', '==', mood));
  }

  /** Client-side text search (Firestore doesn't support full-text natively) */
  async searchText(queryText: string): Promise<JournalEntry[]> {
    const all = await this.getAllOrdered();
    const lower = queryText.toLowerCase();
    return all.filter(entry =>
      entry.text.toLowerCase().includes(lower)
    );
  }
}
