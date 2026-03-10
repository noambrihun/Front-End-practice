import { useState } from "react"
import { Routes, Route } from "react-router-dom"
import AllRecipes from "./pages/AllRecipes"
import AddRecipe from "./pages/AddRecipe"
import HomePage from "./pages/HomePage"
import SearchRecipes from "./pages/SearchRecipes"
import SideBar from "./components/SideBar"

function App() {

  const [recipes, setRecipes] = useState<any[]>([])

  const addRecipe = (recipe: any) => {
    setRecipes([...recipes, recipe])
  }
  

  const deleteRecipe = (index: number) => {
    const updated = recipes.filter((_, i) => i !== index)
    setRecipes(updated)
  }
  

  return (
  <div className="min-h-screen bg-gray-100">

    <SideBar />

    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/all-recipes" element={<AllRecipes recipes={recipes} deleteRecipe={deleteRecipe} />} />
      <Route path="/add-recipe" element={<AddRecipe addRecipe={addRecipe} />} />
      <Route path="/search-recipes" element={<SearchRecipes />} />
    </Routes>

  </div>
)
  
}
export default App;