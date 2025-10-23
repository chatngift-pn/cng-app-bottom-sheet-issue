import AsyncStorage from '@react-native-async-storage/async-storage';

const keys = {
  // userProfile: 'userProfile',
};

// Helper function to safely parse JSON
const safeJsonParse = <T = any>(value: string | null): T | string | null => {
  if (value === null) {
    return null;
  }

  try {
    return JSON.parse(value) as T;
  } catch (error) {
    // If parsing fails, return the raw string if it exists
    return value;
  }
};

// Type guard for valid JSON-serializable values
function isValidJsonValue(value: any): boolean {
  const type = typeof value;

  if (
    value === null ||
    type === 'string' ||
    type === 'number' ||
    type === 'boolean'
  ) {
    return true;
  }

  if (type === 'object') {
    if (Array.isArray(value)) {
      return value.every(isValidJsonValue);
    } else {
      return (
        Object.prototype.toString.call(value) === '[object Object]' &&
        Object.values(value).every(isValidJsonValue)
      );
    }
  }

  return false;
}

const CustomAsyncStorage = {
  keys,

  /**
   * Gets an item from CustomAsyncStorage and safely parses it.
   * @param key The key of the item to retrieve.
   * @returns The parsed value (if JSON), raw string, or null if not found.
   */
  getItem: async <T = any>(key: string): Promise<T | string | null> => {
    try {
      const value = await AsyncStorage.getItem(key);
      console.log(
        `[CustomAsyncStorage] Retrieved raw value for key "${key}":`,
        value,
      );

      if (value === null) {
        return null;
      }

      const parsedValue = safeJsonParse<T>(value);
      console.log(
        `[CustomAsyncStorage] Parsed value for key "${key}":`,
        parsedValue,
      );
      return parsedValue;
    } catch (error) {
      console.error(`[CustomAsyncStorage] Error reading key "${key}":`, error);
      return null;
    }
  },

  /**
   * Sets an item in CustomAsyncStorage after validating and stringifying it.
   * @param key The key of the item to set.
   * @param value The value to set (must be JSON-serializable).
   * @throws Error if value is not JSON-serializable
   */
  setItem: async (key: string, value: any): Promise<void> => {
    try {
      if (!isValidJsonValue(value)) {
        throw new Error(
          `Value for key "${key}" is not JSON-serializable. ` +
            `Only primitive types, arrays, and plain objects are allowed.`,
        );
      }

      const stringifiedValue = JSON.stringify(value);
      console.log(
        `[CustomAsyncStorage] Setting key "${key}" with value:`,
        value,
      );
      await AsyncStorage.setItem(key, stringifiedValue);
    } catch (error) {
      console.error(`[CustomAsyncStorage] Error saving key "${key}":`, error);
      throw error;
    }
  },

  /**
   * Remove the item from storage
   * @param key The key of the item to remove.
   */
  removeItem: async (key: string): Promise<void> => {
    try {
      console.log(`[CustomAsyncStorage] Removing key "${key}"`);
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`[CustomAsyncStorage] Error removing key "${key}":`, error);
      throw error;
    }
  },

  /**
   * Checks if a key exists in storage
   * @param key The key to check
   * @returns boolean indicating existence
   */
  hasItem: async (key: string): Promise<boolean> => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null;
    } catch (error) {
      console.error(`[CustomAsyncStorage] Error checking key "${key}":`, error);
      return false;
    }
  },
};

export default CustomAsyncStorage;
