import { useEffect, useState } from 'react';
import { storage } from '../services/storageService';

/** useState that persists to a versioned localStorage key and recovers from bad data. */
export default function useLocalStorageState(key, initialValue, validate) {
  const [value, setValue] = useState(() => storage.readJSON(key, initialValue, validate));
  useEffect(() => {
    storage.writeJSON(key, value);
  }, [key, value]);
  return [value, setValue];
}
