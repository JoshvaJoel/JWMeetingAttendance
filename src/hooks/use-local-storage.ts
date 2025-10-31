"use client";

import { useState, useEffect, useCallback, useRef } from 'react';

function useLocalStorage<T>(key: string, initialValue: T) {
  const isMounted = useRef(false);

  const [storedValue, setStoredValue] = useState(() => {
    // This function is only executed on the initial render.
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });
  
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  useEffect(() => {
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
