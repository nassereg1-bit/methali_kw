/**
 * منصة المثالي في الاختبارات - طبقة التخزين المتكاملة IndexedDB
 * تحفظ البيانات الهيكلية + أكواد HTML للاختبارات النهائية وبنك الأسئلة التفاعلي + ملفات الوسائط
 */
const DB_NAME = 'AlMithaliExamsPlatformDB';
const DB_VERSION = 1;
const STORE_META = 'platform_meta';
const STORE_BLOBS = 'media_blobs';

class ExamsDatabase {
  constructor() {
    this.db = null;
  }

  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_META)) {
          db.createObjectStore(STORE_META, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(STORE_BLOBS)) {
          db.createObjectStore(STORE_BLOBS, { keyPath: 'id' });
        }
      };
      request.onsuccess = (event) => {
        this.db = event.target.result;
        resolve(this.db);
      };
      request.onerror = (event) => reject(event.target.error);
    });
  }

  async getState() {
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_META], 'readonly');
      const req = tx.objectStore(STORE_META).get('app_state');
      req.onsuccess = () => resolve(req.result ? req.result.value : null);
      req.onerror = () => reject(req.error);
    });
  }

  async saveState(stateObj) {
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_META], 'readwrite');
      const req = tx.objectStore(STORE_META).put({ key: 'app_state', value: stateObj });
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }

  async saveBlob(id, fileOrBlob, meta = {}) {
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_BLOBS], 'readwrite');
      const record = {
        id,
        blob: fileOrBlob,
        name: meta.name || fileOrBlob.name || 'file',
        type: meta.type || fileOrBlob.type || 'application/octet-stream',
        size: fileOrBlob.size || 0,
        createdAt: new Date().toISOString()
      };
      const req = tx.objectStore(STORE_BLOBS).put(record);
      req.onsuccess = () => resolve(id);
      req.onerror = () => reject(req.error);
    });
  }

  async getBlobRecord(id) {
    if (!id) return null;
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_BLOBS], 'readonly');
      const req = tx.objectStore(STORE_BLOBS).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async getBlobURL(id) {
    const rec = await this.getBlobRecord(id);
    if (!rec || !rec.blob) return null;
    return URL.createObjectURL(rec.blob);
  }

  async deleteBlob(id) {
    if (!id) return;
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_BLOBS], 'readwrite');
      const req = tx.objectStore(STORE_BLOBS).delete(id);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }

  async getAllBlobs() {
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_BLOBS], 'readonly');
      const req = tx.objectStore(STORE_BLOBS).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async clearAllBlobs() {
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([STORE_BLOBS], 'readwrite');
      const req = tx.objectStore(STORE_BLOBS).clear();
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }
}

window.examsDB = new ExamsDatabase();
