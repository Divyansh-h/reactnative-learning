import {
  collection,
  query,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  QueryConstraint,
  DocumentData,
  Unsubscribe,
} from 'firebase/firestore';
import { db } from '../firebase';
import { FirestoreError, NotFoundError, PermissionError, NetworkError } from '../../utils/errors';

/**
 * Generic Firestore repository implementing CRUD + realtime listeners.
 * All Firestore details are encapsulated here — consumers never touch Firestore directly.
 */
export abstract class BaseRepository<T extends { id: string }> {
  protected collectionPath: string;

  constructor(protected userId: string, collectionName: string) {
    this.collectionPath = `users/${userId}/${collectionName}`;
  }

  /** Reference to the Firestore collection */
  protected get colRef() {
    return collection(db, this.collectionPath);
  }

  /** Reference to a specific document */
  protected docRef(id: string) {
    return doc(db, this.collectionPath, id);
  }

  /** Wrap Firestore errors into typed AppErrors */
  protected handleError(error: any): never {
    if (error?.code === 'permission-denied') {
      throw new PermissionError();
    }
    if (error?.code === 'unavailable' || error?.message?.includes('network')) {
      throw new NetworkError();
    }
    throw new FirestoreError(error);
  }

  // ─── CRUD ─────────────────────────────────────────────

  async getAll(...constraints: QueryConstraint[]): Promise<T[]> {
    try {
      const q = constraints.length > 0
        ? query(this.colRef, ...constraints)
        : query(this.colRef);
      const snapshot = await getDocs(q);
      return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as T));
    } catch (error) {
      this.handleError(error);
    }
  }

  async getById(id: string): Promise<T> {
    try {
      const snap = await getDoc(this.docRef(id));
      if (!snap.exists()) {
        throw new NotFoundError('Document');
      }
      return { id: snap.id, ...snap.data() } as T;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      this.handleError(error);
    }
  }

  async create(data: Omit<T, 'id' | 'createdAt'>): Promise<string> {
    try {
      const docRef = await addDoc(this.colRef, {
        ...data,
        createdAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      this.handleError(error);
    }
  }

  async update(id: string, data: Partial<Omit<T, 'id' | 'createdAt'>>): Promise<void> {
    try {
      await updateDoc(this.docRef(id), {
        ...data,
        updatedAt: serverTimestamp(),
      } as DocumentData);
    } catch (error) {
      this.handleError(error);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await deleteDoc(this.docRef(id));
    } catch (error) {
      this.handleError(error);
    }
  }

  // ─── REALTIME LISTENER ────────────────────────────────

  listen(
    callback: (items: T[]) => void,
    onError?: (error: Error) => void,
    ...constraints: QueryConstraint[]
  ): Unsubscribe {
    const q = constraints.length > 0
      ? query(this.colRef, ...constraints)
      : query(this.colRef);

    return onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as T));
        callback(items);
      },
      (error) => {
        const mapped = new FirestoreError(error);
        onError?.(mapped);
      }
    );
  }
}
