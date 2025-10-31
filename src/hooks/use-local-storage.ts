"use client";

import { useState, useEffect, useCallback, useRef } from 'react';

// A utility function to check if the code is running on the client
const isClient = typeof window !== 'undefined';

function useLocalStorage<T>(key: string, initialValue: T) {
  const isMounted = useRef(false);

  // Set the initial state from localStorage only on the client
  const [storedValue, setStoredValue] = useState(() => {
    if (isClient) {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    }
    return initialValue;
  });
  
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (isClient) {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);
  
  // This effect synchronizes the state with localStorage when it changes.
  useEffect(() => {
    // Only run this effect on the client
    if (!isClient) {
        return;
    }

    // Skip the first render to avoid unnecessary writes
    if (!isMounted.current) {
        isMounted.current = true;
        return;
    }
    
    try {
        const item = window.localStorage.getItem(key);
        const currentValue = item ? JSON.parse(item) : initialValue;
        if (JSON.stringify(currentValue) !== JSON.stringify(storedValue)) {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        }
    } catch (error) {
        console.error(error);
    }
  }, [key, storedValue, initialValue]);


  return [storedValue, setValue] as const;
}

export default useLocalStorage;

    