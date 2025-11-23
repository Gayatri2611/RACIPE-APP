import { useEffect, useState } from 'react'
import { addRecipeAPI, getRecipes } from './Utils/Api'

function RecipeApp() {
  const [recipes, setRecipes] = useState([])
  const [newRecipe, setNewRecipe] = useState({ title: '', ingredients: '', instructions: '' })

  const addRecipe = async () => {
  await addRecipeAPI(newRecipe);
  setNewRecipe({ title: "", ingredients: "", instructions: "" });
  const updatedRecipes = await getRecipes();
  setRecipes(updatedRecipes);
};

  useEffect(()=>{
    const  fetchRecipes=async()=>{
      // get recipes code
      const data = await getRecipes();
      setRecipes(data)
      console.log(data)
    }
    fetchRecipes();
  },[])
  return (
    <div>
      <h1>Recipe App</h1>
      
      <div>
        <h2>Add Recipe</h2>
        <input
          type="text"
          placeholder="Recipe title"
          value={newRecipe.title}
          onChange={(e) => setNewRecipe({ ...newRecipe, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Ingredients"
          value={newRecipe.ingredients}
          onChange={(e) => setNewRecipe({ ...newRecipe, ingredients: e.target.value })}
        />
        <textarea
          placeholder="Instructions"
          value={newRecipe.instructions}
          onChange={(e) => setNewRecipe({ ...newRecipe, instructions: e.target.value })}
        />
        <button onClick={addRecipe}>Add Recipe</button>
      </div>

      <div>
        <h2>Recipes</h2>
        {
          recipes?.map(ele=>{
            return(
               <div key={ele._id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <h3>{ele?.title}</h3>
          <p><strong>Ingredients:</strong> {ele.ingredients}</p>
          <p><strong>Instructions:</strong> {ele.instructions}</p>
        </div>
            )
          })
        }
         <div style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <h3>Pasta</h3>
          <p><strong>Ingredients:</strong> Pasta, Tomato sauce, Cheese</p>
          <p><strong>Instructions:</strong> Boil pasta. Add sauce. Sprinkle cheese.</p>
        </div>
        <div style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <h3>Sandwich</h3>
          <p><strong>Ingredients:</strong> Bread, Butter, Cheese, Ham</p>
          <p><strong>Instructions:</strong> Toast bread. Add butter. Layer cheese and ham.</p>
        </div> 

      </div>
    </div>
  )
}

export default RecipeApp