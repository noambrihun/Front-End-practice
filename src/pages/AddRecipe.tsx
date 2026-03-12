import { useState} from 'react';
import { useNavigate } from 'react-router-dom';

type Recipe = {
  _id: string;
  title: string;
  ingredients: string[];
  instructions: string;
};

function AddRecipe( {addRecipe}: {addRecipe: (recipe: Recipe) => void}) {
    const [title, setTitle] = useState("")
    const [ingredients, setIngredients] = useState("")
    const [instructions, setInstructions] = useState("")
    const navigate = useNavigate()
    const handleSubmit = async () => {

      const ingredientsArray = ingredients.split(",").map(i => i.trim())
     
      const gptResponse = await fetch("http://localhost:3000/generate-recipe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          ingredients: ingredientsArray
        })
      })
     
      const gptData = await gptResponse.json()
     
      const newRecipe = {
        title,
        ingredients: ingredientsArray,
        instructions: gptData.instructions
      }
     
      const res = await fetch("http://localhost:3000/all-recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newRecipe)
      })
     
      const created = await res.json() as Recipe
      addRecipe(created)
      navigate("/all-recipes")
     }

    return (    
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="w-full max-w-md">
        <h1 className="text-white text-center text-2xl font-bold mb-6">
          Add Recipe
        </h1>

        <div className="flex flex-col gap-4 bg-white/10 backdrop-blur rounded-xl p-6 shadow-xl border border-white/20">
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-medium">Recipe title</label>
            <input
              type="text"
              placeholder="e.g. Chocolate Cake"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-medium">Ingredients (comma separated)</label>
            <input
              type="text"
              placeholder="e.g. flour, sugar, eggs"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-white text-sm font-medium">Instructions</label>
            <textarea
              placeholder="Write the steps..."
              rows={4}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>

         
          <button
            onClick={handleSubmit}
            className="mt-2 w-full bg-amber-500 text-white font-semibold py-3 rounded-lg hover:bg-amber-600 transition-colors"
          >
            Submit
          </button>
         
        </div>
      </div>
    </div>
    )   
}

export default AddRecipe;