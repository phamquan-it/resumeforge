// src/utils/personalInfoDBS.ts
// Service lưu "trạng thái cuối cùng" của mục Thông tin cá nhân vào IndexedDB.
// Tách DB riêng (như avatar) để tránh xung đột version với DB jobs.
import { openDB, type IDBPDatabase, type DBSchema } from 'idb';
import type { PersonalInfo } from '../types';

const DB_NAME = 'cv-app-personalinfo-db';
const STORE = 'personalInfo';
const VERSION = 1;
const KEY = 'last-personal-info';

interface PersonalInfoDB extends DBSchema {
  personalInfo: {
    key: string;
    // value khớp keyPath: 'key' → có trường key + dữ liệu personalInfo.
    value: { key: string; data: PersonalInfo };
  };
}

let dbPromise: Promise<IDBPDatabase<PersonalInfoDB>> | null = null;

function getDB(): Promise<IDBPDatabase<PersonalInfoDB>> {
  if (!dbPromise) {
    dbPromise = openDB<PersonalInfoDB>(DB_NAME, VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE, { keyPath: 'key' });
        }
      },
    });
  }
  return dbPromise;
}

export const personalInfoDBS = {
  /** Lưu trạng thái cuối cùng của personalInfo. */
  async save(data: PersonalInfo): Promise<void> {
    try {
      const db = await getDB();
      await db.put(STORE, { key: KEY, data });
    } catch (error) {
      console.error('personalInfoDBS save error:', error);
    }
  },

  /** Đọc trạng thái đã lưu (null nếu chưa có). */
  async load(): Promise<PersonalInfo | null> {
    try {
      const db = await getDB();
      const row = await db.get(STORE, KEY);
      return row?.data ?? null;
    } catch (error) {
      console.error('personalInfoDBS load error:', error);
      return null;
    }
  },

  /** Xóa bản lưu hiện tại. */
  async remove(): Promise<void> {
    try {
      const db = await getDB();
      await db.delete(STORE, KEY);
    } catch (error) {
      console.error('personalInfoDBS remove error:', error);
    }
  },
};
