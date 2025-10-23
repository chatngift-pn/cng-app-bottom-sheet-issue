const keys = {
  userProfile: 'userProfile',
};

type MemoryStore = {
  [key: string]: any; // Can store any value
};

const memoryStore: MemoryStore = {};

const SyncStorage = {
  keys,
  show: () => {
    console.log('IN MEMORY STORAGE: ', memoryStore);
  },
  getItem: (key: string): any | null => {
    return memoryStore[key] || null; // Retrieve data synchronously from memory
  },

  setItem: (key: string, value: any): void => {
    memoryStore[key] = value; // Store data synchronously in memory
  },

  removeItem: (key: string): void => {
    delete memoryStore[key]; // Remove item synchronously from memory
  },
};

export default SyncStorage;
