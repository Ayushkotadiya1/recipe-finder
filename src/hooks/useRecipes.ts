import { useState, useEffect } from "react";
import type { Recipe, RecipesResponse } from "../types";

/**
 * useRecipes
 * A simple custom hook to fetch data.
 * In a 4-hour interview, keep it simple: useState + useEffect.
 */
function useRecipes() {
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const fetchRecipes = async () => {
            try {
                setLoading(true);
                const response = await fetch("https://dummyjson.com/recipes?limit=0");
                if (!response.ok) {
                    throw new Error("Failed to fetch recipes");
                }
                const data: RecipesResponse = await response.json();
                
                if (isMounted) {
                    setRecipes(data.recipes);
                    setError(null);
                }
            } catch (err: any) {
                if (isMounted) {
                    setError(err.message || "An unexpected error occurred");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchRecipes();

        return () => {
            isMounted = false; // Cleanup to prevent state updates on unmounted component
        };
    }, []);

    return { recipes, loading, error };
}

export default useRecipes;
