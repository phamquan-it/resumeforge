// src/utils/jobStorage.ts
// Service lưu jobs vào IndexedDB (dùng thư viện idb).
import { openDB, type IDBPDatabase, type DBSchema } from 'idb';
import type { SavedJob } from '../store/slices/jobSlice';

const DB_NAME = 'cv-app-db';
const STORE = 'jobs';
const VERSION = 1;

interface CVDB extends DBSchema {
  jobs: {
    key: string;
    value: SavedJob;
  };
}

let dbPromise: Promise<IDBPDatabase<CVDB>> | null = null;

// Singleton connection.
function getDB(): Promise<IDBPDatabase<CVDB>> {
  if (!dbPromise) {
    dbPromise = openDB<CVDB>(DB_NAME, VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE, { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

export class JobStorage {
  /** Lấy tất cả jobs, sắp xếp theo ngày lưu mới nhất. */
  async getAll(): Promise<SavedJob[]> {
    try {
      const db = await getDB();
      const all = await db.getAll(STORE);
      return all.sort(
        (a, b) => new Date(b.dateSaved).getTime() - new Date(a.dateSaved).getTime()
      );
    } catch (error) {
      console.error('IndexedDB getAll error:', error);
      return [];
    }
  }

  /** Ghi toàn bộ danh sách jobs (dùng khi thêm/sửa/xóa/import). */
  async saveAll(jobs: SavedJob[]): Promise<void> {
    try {
      const db = await getDB();
      const tx = db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      // Clear rồi ghi lại toàn bộ để đảm bảo nhất quán với state.
      await store.clear();
      for (const job of jobs) {
        await store.put(job);
      }
      await tx.done;
    } catch (error) {
      console.error('IndexedDB saveAll error:', error);
    }
  }

  /** Xoá toàn bộ. */
  async clear(): Promise<void> {
    try {
      const db = await getDB();
      await db.clear(STORE);
    } catch (error) {
      console.error('IndexedDB clear error:', error);
    }
  }
}

export default new JobStorage();
