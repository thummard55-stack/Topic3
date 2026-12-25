import { useState } from "react";

function useLocalStorage(key, initialValue) {

  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);

      return saved !== null
        ? JSON.parse(saved)
        : initialValue;
    } catch {
      return initialValue;
    }
  });

  const updateValue = (newValue) => {
    setValue((prev) => {
      const valueToSave =
        typeof newValue === "function"
          ? newValue(prev)
          : newValue;

      localStorage.setItem(
        key,
        JSON.stringify(valueToSave)
      );

      return valueToSave;
    });
  };

  return [value, updateValue];
}

export default useLocalStorage;