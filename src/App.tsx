import { Routes, Route } from 'react-router-dom'
import SideBar from './components/SideBar'
import SearchRecipes from './pages/SearchRecipes'
import AddRecipe from './pages/AddRecipe'
import AllRecipes from './pages/AllRecipes'
import HomePage from './pages/HomePage'
import './index.css'
function App() {
  return (
    <div className="min-h-screen bg-gray-800">
      <SideBar />
      <Routes>
        <Route path="/" element={<HomePage   />} />
      <Route path="/search-recipes" element={<SearchRecipes />} />
        <Route path="/add-recipe" element={<AddRecipe />} />
        <Route path="/all-recipes" element={<AllRecipes />} />
      </Routes>
    </div>
  );
}

export default App;