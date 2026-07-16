import { Heart, Clock, Utensils, Star } from "lucide-react";
import type { Recipe } from "../types";

interface RecipeCardProps {
    recipe: Recipe;
    isFavorite: boolean;
    onToggleFavorite: (id: number) => void;
}

function RecipeCard({ recipe, isFavorite, onToggleFavorite }: RecipeCardProps) {
    return (
        <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md hover:ring-gray-300">
            {/* Image Section */}
            <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                />
                
                {/* Favorite Button Overlay */}
                <button
                    onClick={() => onToggleFavorite(recipe.id)}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-transform hover:scale-110 active:scale-95"
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                    <Heart
                        size={20}
                        className={isFavorite ? "fill-red-500 text-red-500" : "text-gray-500"}
                    />
                </button>
            </div>

            {/* Content Section */}
            <div className="flex flex-1 flex-col p-5">
                {/* Meta info (Rating & Cuisine) */}
                <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-500">
                        <Star size={16} className="fill-amber-500" />
                        <span className="text-sm font-semibold text-gray-700">
                            {recipe.rating.toFixed(1)}
                        </span>
                        <span className="text-xs text-gray-400">
                            ({recipe.reviewCount})
                        </span>
                    </div>
                    <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-orange-700">
                        {recipe.cuisine}
                    </span>
                </div>

                {/* Title */}
                <h3 className="mb-3 text-lg font-bold leading-tight text-gray-900">
                    {recipe.name}
                </h3>

                {/* Tags */}
                <div className="mb-4 flex flex-wrap gap-1.5">
                    {recipe.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600">
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Footer details */}
                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                        <Clock size={16} />
                        <span>{recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Utensils size={16} />
                        <span>{recipe.difficulty}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RecipeCard;
