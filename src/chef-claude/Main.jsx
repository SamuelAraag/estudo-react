import { useState } from "react"
import "./input-section.css"

export default function Main() {
  const [ingredient, setIngredient] = useState("")
  const [ingredients, setIngredients] = useState([
    "1 tbsp of Oregano",
    "2 cloves of Garlic",
    "3 tbsp of Olive Oil",
  ])

  function addIngredient(event) {
    event.preventDefault()
    const newIngredient = ingredient.trim()

    if (!newIngredient) return

    setIngredients((currentIngredients) => [...currentIngredients, newIngredient])
    setIngredient("")
  }

  return (
    <main className="main">
      <form className="ingredient-form" onSubmit={addIngredient}>
        <input
          type="text"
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
        <h1>Ingredients</h1>
        <ul className="ingredients-list">
          {ingredients.map((item, index) => (
            <li key={`${item}-${index}`} className="ingredient-item">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
