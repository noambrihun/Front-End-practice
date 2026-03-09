import { Link } from 'react-router-dom'
function SideBar() {
    return (
       <div className='bg-gray-700 text-white text-center p-4 w-64 h-screen fixed left-0  top-2 gap-4 shadow-lg'>
        <h1 className='text-2xl font-bold underline p-2 decoration-white'>Recipe App</h1>
        <div className='flex flex-col py-4 gap-4 items-center justify-center'>
       <Link to="/" className="hover:scale-105 transition-all duration-300 font-bold text-lg shadow-lg">Home</Link>
        <Link to="/search-recipes" className="hover:scale-105 transition-all duration-300 font-bold text-lg shadow-lg">Search Recipes</Link>
        <Link to="/add-recipe" className="hover:scale-105 transition-all duration-300 font-bold text-lg shadow-lg">Add Recipe</Link>
        <Link to="/all-recipes" className="hover:scale-105 transition-all duration-300 font-bold text-lg shadow-lg">All Recipes</Link>
        </div> 
    </div> 
    )
}
export default SideBar;