import { Routes, Route } from "react-router-dom"
import { useState, useEffect } from "react"
import AllRecipes from "./pages/AllRecipes"
import AddRecipe from "./pages/AddRecipe"
import HomePage from "./pages/HomePage"
import SearchRecipes from "./pages/SearchRecipes"
import SideBar from "./components/SideBar"

type Recipe = {
  _id: string;
  title: string;
  ingredients: string[];
  instructions: string;
}
function App( ) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  const addRecipe = (recipe: Recipe) => {
    setRecipes(prev => [...prev, recipe])
  }

  useEffect(() => {
    fetch('http://localhost:3000/all-recipes')
    .then(response => response.json())
    .then(data => setRecipes(data))
    .catch((err) => console.error('Error fetching recipes:', err))
  }, [])


  const deleteRecipe = async (id: string) => {
    await fetch(`http://localhost:3000/all-recipes/${id}`, {
    method: 'DELETE'
   })
   setRecipes(prev => prev.filter((recipe: Recipe) => recipe._id !== id))
    
  }
  

  return (
  <div className="min-h-screen bg-gray-100">

    <SideBar />

    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/all-recipes" element={<AllRecipes recipes={recipes} deleteRecipe={deleteRecipe} />} />
      <Route path="/add-recipe" element={<AddRecipe addRecipe={addRecipe}/>} />
      <Route path="/search-recipes" element={<SearchRecipes recipes={recipes} deleteRecipe={deleteRecipe} />} />
    </Routes>

  </div>
)
  
}
export default App;