"use client";

import { useState, useEffect, useCallback } from 'react';

// This is a modified version of the useLocalStorage hook that is safe for SSR
// It will only read from localStorage on the client side after the component has mounted.
function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  // By using a function for useState's initial value, we ensure it only runs once.
  const [storedValue, setStoredValue] = useState<T>(() => {
    // This part does not run on the server.
    // On the first client render, it will be initialValue.
    return initialValue;
  });

  // We need a separate state to know if we are on the client yet.
  const [isClient, setIsClient] = useState(false);

  // This effect runs once after the component mounts on the client.
  useEffect(() => {
    setIsClient(true);
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      } else {
        // If no item in localStorage, initialize it with the provided initialValue
        window.localStorage.setItem(key, JSON.stringify(initialValue));
        setStoredValue(initialValue);
      }
    } catch (error) {
      console.warn(`Error reading localStorage key “${key}”:`, error);
      // If error, ensure initialValue is set in state and localStorage
      setStoredValue(initialValue);
      window.localStorage.setItem(key, JSON.stringify(initialValue));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        if (isClient) {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.error(`Error setting localStorage key “${key}”:`, error);
      }
    },
    [key, storedValue, isClient]
  );

  // Return the value from state. On server it's always initialValue.
  // On client, it will be updated to localStorage value after mount.
  return [storedValue, setValue];
}

export default useLocalStorage;
