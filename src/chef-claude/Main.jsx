import { useState } from "react"
import "./input-section.css"
import { getRecipe } from "./ai"
import ReactMarkdown from "react-markdown"

export default function Main() {
  const [ingredient, setIngredient] = useState("")
  const [ingredients, setIngredients] = useState([])
  const [recipe, setRecipe] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleGetRecipe() {
    setIsLoading(true)
    setError("")
    try {
      const recipeMarkdown = await getRecipe(ingredients)
      setRecipe(recipeMarkdown)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  function addIngredient(formData) {
    const ingredientValue = formData.get("ingredient")
    const newIngredient =
      typeof ingredientValue === "string" ? ingredientValue.trim() : ""

    if (!newIngredient) return

    setIngredients((currentIngredients) => [...currentIngredients, newIngredient])
    setIngredient("")
  }

  return (
    <main className="main">
      <form className="ingredient-form" action={addIngredient}>
        <input
          type="text"
          name="ingredient"
          className="ingredient-input"
          placeholder="e.g. oregano"
          aria-label="Ingredient"
          value={ingredient}
          onChange={(event) => setIngredient(event.target.value)}
        />
        <button className="add-ingredient-button" type="submit">
          <span className="plus-icon" aria-hidden="true">+</span>
          Add ingredient
        </button>
      </form>

      <section className="ingredients-section">
        <h1>Ingredients on hand:</h1>
        <ul className="ingredients-list">
          {ingredients.map((item, index) => (
            <li key={`${item}-${index}`} className="ingredient-item">
              {item}
            </li>
          ))}
        </ul>
        {ingredients.length > 3 && (
          <div className="get-recipe-container">
            <div className="get-recipe-copy">
              <h3>Ready for a recipe?</h3>
              <p>Generate a recipe from your list of ingredients.</p>
            </div>
            <button
              className="get-recipe-button"
              type="button"
              onClick={handleGetRecipe}
              disabled={isLoading}
            >
              {isLoading ? "Generating..." : "Get a recipe"}
            </button>
          </div>
        )}
      </section>

      {error && <p className="recipe-error">{error}</p>}

      {recipe && (
        <section className="suggested-recipe" aria-live="polite">
          <h2>Chef Claude Recommends:</h2>
          <ReactMarkdown>{recipe}</ReactMarkdown>
        </section>
      )}
    </main>
  )
}
