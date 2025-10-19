/**
 * Safely persist data to localStorage
 */
export function safelyPersist(key: string, data: unknown): boolean {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(key, serialized);
    return true;
  } catch (e) {
    if (e instanceof DOMException && e.name === 'QuotaExceededError') {
      console.error('LocalStorage quota exceeded');
      return false;
    }
    console.error('Error persisting data:', e);
    return false;
  }
}

/**
 * Safely retrieve data from localStorage
 */
export function safelyRetrieve<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;

    return JSON.parse(item) as T;
  } catch (e) {
    console.error('Error retrieving data:', e);
    return defaultValue;
  }
}

/**
 * Remove item from localStorage
 */
export function safelyRemove(key: string): boolean {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (e) {
    console.error('Error removing data:', e);
    return false;
  }
}

/**
 * Clear all localStorage
 */
export function clearAll(): boolean {
  try {
    localStorage.clear();
    return true;
  } catch (e) {
    console.error('Error clearing storage:', e);
    return false;
  }
}

/**
 * Export data as JSON string
 */
export function exportData(key: string): string | null {
  try {
    const data = localStorage.getItem(key);
    return data;
  } catch (e) {
    console.error('Error exporting data:', e);
    return null;
  }
}

/**
 * Import data from JSON string
 */
export function importData(key: string, jsonString: string): boolean {
  try {
    // Validate JSON
    JSON.parse(jsonString);
    localStorage.setItem(key, jsonString);
    return true;
  } catch (e) {
    console.error('Error importing data:', e);
    return false;
  }
}
