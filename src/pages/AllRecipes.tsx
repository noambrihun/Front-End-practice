import RecipeCard from '../components/RecipeCard';


type Recipe = {
    _id: string;
    title: string;
    ingredients: string[];
    instructions: string;
}
  
   function AllRecipes( {recipes, deleteRecipe}: {recipes: Recipe[], deleteRecipe: (id: string) => void}) {
    
    return (
    /* מסך מלא גובה, פלקס עמודות, מרכוז, ריווח, רקע גרדיאנט */
    <div className="min-h-screen flex flex-col items-center p-4 bg-gradient-to-b from-slate-800 to-slate-900">
      {/* רשת מתכונים: מובייל עמודה 1, טאבלט 2, דסקטופ 3; רווחים; כרטיסים מיושרים לגובה */}
      <div className="w-full max-w-6xl py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
        {recipes.length === 0 ? (
          <p className="text-white/70 col-span-full text-center text-lg">No recipes yet. Add one!</p>
        ) : (
         recipes.map((recipe: Recipe) => (
            <RecipeCard
              key={recipe._id}
              title={recipe.title}
              ingredients={recipe.ingredients}
              instructions={recipe.instructions}
              onDelete={() => deleteRecipe(recipe._id)}
              _id={recipe._id}
            />
   
          ))
        )}
        
      </div>
    </div>
  )
  }
  export default AllRecipes;