import { useState, useEffect } from "react";

/**
 * A hook that debounces a value.
 *
 * @param value The value to debounce
 * @param delay The time to wait in milliseconds before setting the debounced value
 * @returns The debounced value
 */
export const useDebounce = (value:string, delay:number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// export default useDebounce;
