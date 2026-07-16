import { useState, useMemo } from "react";
import { Search, ChefHat } from "lucide-react";
import useRecipes from "./hooks/useRecipes";
import useLocalStorage from "./hooks/useLocalStorage";
import RecipeCard from "./components/RecipeCard";

function App() {
    const { recipes, loading, error } = useRecipes();
    const [favorites, setFavorites] = useLocalStorage<number[]>("recipe-favorites", []);
    
    const [searchQuery, setSearchQuery] = useState("");
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

    // Derived state for filtering
    const filteredRecipes = useMemo(() => {
        let result = recipes;

        if (showFavoritesOnly) {
            result = result.filter(recipe => favorites.includes(recipe.id));
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(recipe => 
                recipe.name.toLowerCase().includes(query) ||
                recipe.cuisine.toLowerCase().includes(query)
            );
        }

        return result;
    }, [recipes, favorites, searchQuery, showFavoritesOnly]);

    const handleToggleFavorite = (id: number) => {
        setFavorites(prev => 
            prev.includes(id) 
                ? prev.filter(favId => favId !== id)
                : [...prev, id]
        );
    };

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <ChefHat className="text-orange-500" size={28} />
                        <h1 className="text-xl font-bold text-gray-900">RecipeFinder</h1>
                    </div>
                    
                    <button
                        onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                        className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                            showFavoritesOnly 
                                ? "bg-orange-100 text-orange-700 hover:bg-orange-200" 
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                    >
                        {showFavoritesOnly ? "Show All Recipes" : `My Favorites (${favorites.length})`}
                    </button>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Search Bar */}
                <div className="mb-8 relative max-w-xl">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search recipes or cuisine..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full rounded-xl border border-gray-300 bg-white py-3 pl-10 pr-3 text-sm placeholder-gray-500 shadow-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                </div>

                {/* Main Content Area */}
                {loading && (
                    <div className="flex h-64 items-center justify-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-orange-500"></div>
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-600">
                        <p className="font-semibold">Oops! Something went wrong.</p>
                        <p className="text-sm">{error}</p>
                    </div>
                )}

                {!loading && !error && filteredRecipes.length === 0 && (
                    <div className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm">
                        <ChefHat className="mx-auto mb-4 h-12 w-12 text-gray-300" />
                        <h2 className="text-lg font-semibold text-gray-900">No recipes found</h2>
                        <p className="mt-1 text-gray-500">
                            {showFavoritesOnly 
                                ? "You haven't saved any favorite recipes yet." 
                                : "Try adjusting your search terms."}
                        </p>
                    </div>
                )}

                {!loading && !error && filteredRecipes.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredRecipes.map((recipe) => (
                            <RecipeCard
                                key={recipe.id}
                                recipe={recipe}
                                isFavorite={favorites.includes(recipe.id)}
                                onToggleFavorite={handleToggleFavorite}
                            />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
