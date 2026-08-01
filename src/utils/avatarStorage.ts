// src/utils/avatarStorage.ts
// Service lưu ảnh đại diện (avatar) cuối cùng vào IndexedDB để khôi phục sau khi reload.
// Dùng DB riêng (không gộp với jobs DB) để tránh xung đột version khi upgrade.
import { openDB, type IDBPDatabase, type DBSchema } from 'idb';

const DB_NAME = 'cv-app-avatar-db';
const STORE = 'avatar';
const VERSION = 1;
// Dùng key cố định vì chỉ lưu 1 ảnh "cuối cùng".
const AVATAR_KEY = 'last-avatar';

interface AvatarDB extends DBSchema {
  avatar: {
    key: string;
    // value khớp với keyPath: 'key' → phải có trường key + dữ liệu.
    value: { key: string; dataUrl: string };
  };
}

let dbPromise: Promise<IDBPDatabase<AvatarDB>> | null = null;

function getDB(): Promise<IDBPDatabase<AvatarDB>> {
  if (!dbPromise) {
    dbPromise = openDB<AvatarDB>(DB_NAME, VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE, { keyPath: 'key' });
        }
      },
    });
  }
  return dbPromise;
}

export const avatarStorage = {
  /** Lưu ảnh avatar cuối cùng. */
  async save(dataUrl: string): Promise<void> {
    try {
      const db = await getDB();
      await db.put(STORE, { key: AVATAR_KEY, dataUrl });
    } catch (error) {
      console.error('avatarStorage save error:', error);
    }
  },

  /** Đọc ảnh avatar cuối cùng (trả '' nếu chưa có). */
  async load(): Promise<string> {
    try {
      const db = await getDB();
      const row = await db.get(STORE, AVATAR_KEY);
      return row?.dataUrl || '';
    } catch (error) {
      console.error('avatarStorage load error:', error);
      return '';
    }
  },

  /** Xóa ảnh avatar đã lưu (khi người dùng xóa ảnh). */
  async remove(): Promise<void> {
    try {
      const db = await getDB();
      await db.delete(STORE, AVATAR_KEY);
    } catch (error) {
      console.error('avatarStorage remove error:', error);
    }
  },
};
