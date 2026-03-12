import { useState } from "react"
import RecipeCard from "../components/RecipeCard"

type Recipe = {
  _id: string
  title: string
  ingredients: string[]
  instructions: string
}

function SearchRecipes({ recipes, deleteRecipe }: { recipes: Recipe[]; deleteRecipe: (id: string) => void }) {

  const [search, setSearch] = useState("")

  const filteredRecipes = recipes.filter(recipe => {
    const q = search.toLowerCase().trim()
    if (!q) return true
    const matchTitle = recipe.title.toLowerCase().includes(q)
    const matchIngredients = recipe.ingredients.some(ing =>
      ing.toLowerCase().includes(q)
    )
    const matchInstructions = recipe.instructions.toLowerCase().includes(q)
    return matchTitle || matchIngredients || matchInstructions
  })

  return (
    <div className="min-h-screen flex flex-col items-center p-6 md:p-8 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="w-full max-w-md mb-8">
        <input
          type="text"
          placeholder="Search recipe..."
          className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white/95 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-lg"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-items-start">
        {filteredRecipes.length === 0 ? (
          <p className="text-white/70 text-lg col-span-full">אין מתכונים תואמים. נסה מילה אחרת.</p>
        ) : (
          filteredRecipes.map(recipe => (
            <RecipeCard
              key={recipe._id}
              _id={recipe._id}
              title={recipe.title}
              ingredients={recipe.ingredients}
              instructions={recipe.instructions}
              onDelete={deleteRecipe}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default SearchRecipes