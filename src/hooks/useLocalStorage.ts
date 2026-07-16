import { useState, useEffect } from "react";

/**
 * useLocalStorage
 * A generic hook to sync state with window.localStorage.
 * Perfect for a 4-hour interview task to show understanding of persistence
 * without over-engineering with Context or Redux.
 */
function useLocalStorage<T>(key: string, initialValue: T) {
    // Pass initial state function to useState so logic is only executed once
    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error("Error reading localStorage", error);
            return initialValue;
        }
    });

    // Sync state changes back to localStorage
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.error("Error setting localStorage", error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue] as const;
}

export default useLocalStorage;
