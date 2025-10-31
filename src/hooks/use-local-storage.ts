"use client";

import { useState, useEffect, useCallback } from 'react';

const isServer = typeof window === 'undefined';

// This is a modified version of the useLocalStorage hook that is safe for SSR
// It will only read from localStorage on the client side after the component has mounted.
function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  // Effect to read from localStorage on the client
  useEffect(() => {
    if (isServer) {
      return;
    }
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.warn(`Error reading localStorage key “${key}”:`, error);
    }
  }, [key]);


  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      if (isServer) {
        console.warn(`Tried to set localStorage key “${key}” on the server.`);
        return;
      }
      try {
        // Allow value to be a function so we have same API as useState
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        // Save state
        setStoredValue(valueToStore);
        // Save to local storage
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error(`Error setting localStorage key “${key}”:`, error);
      }
    },
    [key, storedValue]
  );

  return [storedValue, setValue];
}

export default useLocalStorage;
