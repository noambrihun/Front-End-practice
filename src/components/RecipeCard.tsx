
type RecipeCardProps = {
    title: string;
    instructions: string;
    ingredients: string[];
    onDelete: (_id: string) => void;
    _id: string;
}

function RecipeCard({ title, instructions, ingredients, onDelete, _id }: RecipeCardProps) {
    return (
      <div className="flex flex-col max-w-md w-full bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 overflow-hidden">
        {/* flex-col=עמודות | max-w-md=רוחב מקס | w-full=רוחב מלא | bg-gradient-to-br=גרדיאנט לפינה | rounded-2xl=פינות מעוגלות | shadow + hover | transition */}

        <div className="h-2 w-full bg-gradient-to-r from-amber-400 via-orange-500 to-red-500" />
        {/* h-2=גובה | w-full=רוחב מלא | bg-gradient-to-r=גרדיאנט אופקי */}

        <div className="p-6 flex flex-col gap-4 flex-1">
          {/* p-6=ריווח פנימי | flex flex-col gap-4=עמודות עם רווח | flex-1=תפיסת מקום */}

          <h2 className="text-2xl font-bold text-white capitalize tracking-wide group-hover:text-amber-400 transition-colors duration-300">
            {title}
          </h2>
          {/* text-2xl=גודל | font-bold=מודגש | capitalize=אות ראשונה גדולה | tracking-wide=ריווח אותיות | group-hover + transition */}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-amber-400 mb-2">
              Ingredients
            </h3>
            {/* text-sm=קטן | uppercase | tracking-widest | text-amber-400 | mb-2=מרווח תחתון */}

            <ul className="flex flex-wrap gap-2">
              {ingredients.map((item, i) => (
                <li key={i} className="bg-gray-700/60 text-gray-200 text-xs px-3 py-1 rounded-full border border-gray-600">
                  {item}
                </li>
              ))}
            </ul>
            {/* flex flex-wrap=שבירה לשורה | gap-2 | li: bg אפור, text-xs, px-3 py-1, rounded-full, border */}
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-amber-400 mb-2">
              Instructions
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line line-clamp-4">
              {instructions}
            </p>
            {/* text-gray-300, text-sm | leading-relaxed=שורות מרווחות | whitespace-pre-line=שומר שורות | line-clamp-4=חיתוך ל-4 */}
          </div>

          <div className="flex gap-3 pt-2 border-t border-gray-700 mt-auto">
            {/* flex gap-3=בשורה עם רווח | pt-2, border-t=קו מפריד | mt-auto=דחיפה לתחתית */}
            <button
              onClick={() => onDelete(_id)}
              className="flex-1 bg-transparent border border-red-500/60 text-red-400 hover:bg-red-500 hover:text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              Delete
            </button>
            {/* border אדום, hover: bg-red-500 text-white */}
          </div>
        </div>

      </div>
    )
}
export default RecipeCard;