function Home() {
    return (
        <div className="min-h-screen bg-gray-800 flex flex-col items-center justify-center text-white p-4">
            <h1 className="text-4xl font-bold mb-4">
                Welcome to the Home Page
            </h1>
            <br />
            <p className=" text-white text-lg">
                This is the home page of the recipe app.
                <br />
                <br />
                You can search for recipes, add recipes, and view all recipes.
            </p>
        
        </div>
    )
}

export default Home;