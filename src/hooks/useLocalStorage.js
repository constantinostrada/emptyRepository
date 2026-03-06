import { useState, useEffect } from 'react';

/**
 * A drop-in replacement for useState that persists its value in localStorage.
 *
 * @template T
 * @param {string} key - The localStorage key to read/write.
 * @param {T} initialValue - Fallback value when no stored value exists.
 * @returns {[T, React.Dispatch<React.SetStateAction<T>>]} Stateful value and setter.
 *
 * @example
 * const [theme, setTheme] = useLocalStorage('theme', 'light');
 */
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`useLocalStorage: failed to read key "${key}"`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`useLocalStorage: failed to write key "${key}"`, error);
    }
  }, [key, storedValue]);

  // Keep in sync across browser tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== key || event.storageArea !== window.localStorage) return;
      try {
        setStoredValue(
          event.newValue !== null ? JSON.parse(event.newValue) : initialValue
        );
      } catch (error) {
        console.warn(`useLocalStorage: sync error for key "${key}"`, error);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, initialValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
