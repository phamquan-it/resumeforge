// src/utils/customLayoutStorage.ts
// Service lưu danh sách "mẫu custom layout" (grid + style) vào IndexedDB.
// Dùng DB riêng để tránh xung đột version với các DB khác.
import { openDB, type IDBPDatabase, type DBSchema } from 'idb';
import type { CustomLayoutConfig } from '../types/template.types';

const DB_NAME = 'cv-app-customlayout-db';
const STORE = 'layouts';
const VERSION = 1;
const LIST_KEY = 'saved-layouts';

interface CustomLayoutDB extends DBSchema {
  layouts: {
    key: string;
    value: { key: string; data: CustomLayoutConfig[] };
  };
}

let dbPromise: Promise<IDBPDatabase<CustomLayoutDB>> | null = null;

function getDB(): Promise<IDBPDatabase<CustomLayoutDB>> {
  if (!dbPromise) {
    dbPromise = openDB<CustomLayoutDB>(DB_NAME, VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE, { keyPath: 'key' });
        }
      },
    });
  }
  return dbPromise;
}

export const customLayoutStorage = {
  /** Đọc danh sách mẫu custom layout đã lưu. */
  async getAll(): Promise<CustomLayoutConfig[]> {
    try {
      const db = await getDB();
      const row = await db.get(STORE, LIST_KEY);
      return row?.data ?? [];
    } catch (error) {
      console.error('customLayoutStorage getAll error:', error);
      return [];
    }
  },

  /** Ghi toàn bộ danh sách mẫu custom layout. */
  async saveAll(layouts: CustomLayoutConfig[]): Promise<void> {
    try {
      const db = await getDB();
      await db.put(STORE, { key: LIST_KEY, data: layouts });
    } catch (error) {
      console.error('customLayoutStorage saveAll error:', error);
    }
  },
};
