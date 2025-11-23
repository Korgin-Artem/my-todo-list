import { useState } from 'react';

export const useLocalStorage = (key, initialValue) => {
  // Функция для получения начального значения
  const getInitialValue = () => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Ошибка при чтении ${key} из localStorage:`, error);
      return initialValue;
    }
  };

  const [storedValue, setStoredValue] = useState(getInitialValue);

  // Обновляем localStorage при изменении значения
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Ошибка при сохранении ${key} в localStorage:`, error);
    }
  };

  return [storedValue, setValue];
};