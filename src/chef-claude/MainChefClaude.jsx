import { useLayoutEffect, useRef, useState } from "react"
import ReactMarkdown from "react-markdown"
import "./input-section.css"
import { getRecipe } from "./ai"

const MIN_INGREDIENTS = 4
const SUGGESTIONS = ["chicken", "rice", "tomato", "onion", "garlic", "pasta"]

function RecipeSkeleton() {
  return (
    <div className="recipe-panel recipe-skeleton" aria-busy="true">
      <p className="recipe-status">
        <span className="recipe-status-dot" aria-hidden="true" />
        Chef Claude is cooking up a recipe...
      </p>
      <div className="sk sk-title" />
      <div className="sk sk-mid" />
      <div className="sk" />
      <div className="sk sk-short" />
      <div className="sk" />
      <div className="sk sk-mid" />
      <div className="sk sk-short" />
    </div>
  )
}

function RecipeError({ onRetry }) {
  return (
    <div className="recipe-panel recipe-error" role="alert">
      <div className="recipe-error-content">
        <span className="recipe-error-tag">Something went wrong</span>
        <strong>We couldn't get a recipe</strong>
        <p>Chef Claude didn't answer this time. Your ingredients are still here, try again.</p>
        <button className="chef-button chef-button-primary" type="button" onClick={onRetry}>
          Try again
        </button>
      </div>
    </div>
  )
}

function RecipeCard({ recipe, onAnother }) {
  const [copyLabel, setCopyLabel] = useState("Copy recipe")

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(recipe)
      setCopyLabel("Copied")
    } catch (error) {
      console.error("[chef-claude]", error)
      setCopyLabel("Couldn't copy")
    } finally {
      setTimeout(() => setCopyLabel("Copy recipe"), 2000)
    }
  }

  return (
    <article className="recipe-panel recipe-card">
      <span className="recipe-eyebrow">Chef Claude recommends</span>
      <div className="recipe-markdown">
        <ReactMarkdown>{recipe}</ReactMarkdown>
      </div>
      <div className="recipe-actions">
        <button className="chef-button chef-button-ghost" type="button" onClick={handleCopy}>
          {copyLabel}
        </button>
        <button className="chef-button chef-button-primary" type="button" onClick={onAnother}>
          Get another recipe
        </button>
      </div>
    </article>
  )
}

export default function MainChefClaude() {
  const [ingredient, setIngredient] = useState("")
  const [ingredients, setIngredients] = useState([])
  const [hint, setHint] = useState({ text: "Press Enter to add.", isError: false })
  const [status, setStatus] = useState("idle")
  const [recipe, setRecipe] = useState("")
  const [leaving, setLeaving] = useState([])
  const pantryRef = useRef(null)
  const resultRef = useRef(null)
  const pantryStartRef = useRef(null)
  const inputRef = useRef(null)

  const isResultOpen = status !== "idle"
  const missing = Math.max(0, MIN_INGREDIENTS - ingredients.length)
  const isReady = missing === 0
  const isLoading = status === "loading"
  const remainingSuggestions = SUGGESTIONS.filter(
    (suggestion) => !ingredients.some((item) => item.toLowerCase() === suggestion)
  )

  useLayoutEffect(() => {
    try {
      const pantry = pantryRef.current
      const start = pantryStartRef.current
      if (!pantry || start === null) return
      pantryStartRef.current = null

      const isStacked = window.matchMedia("(max-width: 820px)").matches
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (isStacked || reduceMotion) {
        resultRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
        return
      }

      const end = pantry.getBoundingClientRect().left
      pantry.style.transition = "none"
      pantry.style.transform = `translateX(${start - end}px)`
      pantry.getBoundingClientRect()
      pantry.style.transition = ""
      pantry.style.transform = ""
    } catch (error) {
      console.error("[chef-claude]", error)
    }
  }, [isResultOpen])

  function addIngredient(rawValue) {
    const value = rawValue.trim()
    if (!value) {
      setHint({ text: "Type an ingredient first.", isError: true })
      inputRef.current?.focus()
      return false
    }
    if (ingredients.some((item) => item.toLowerCase() === value.toLowerCase())) {
      setHint({ text: `${value} is already on your list.`, isError: true })
      return false
    }
    setIngredients((current) => [...current, value])
    setHint({ text: `${value} added.`, isError: false })
    return true
  }

  function handleSubmit(event) {
    try {
      event.preventDefault()
      if (addIngredient(ingredient)) setIngredient("")
    } catch (error) {
      console.error("[chef-claude]", error)
    }
  }

  function handleChange(event) {
    setIngredient(event.target.value)
    if (hint.isError) setHint({ text: "Press Enter to add.", isError: false })
  }

  function removeIngredient(value) {
    try {
      setLeaving((current) => [...current, value])
      setTimeout(() => {
        setIngredients((current) => current.filter((item) => item !== value))
        setLeaving((current) => current.filter((item) => item !== value))
      }, 200)
      setHint({ text: `${value} removed.`, isError: false })
      inputRef.current?.focus()
    } catch (error) {
      console.error("[chef-claude]", error)
    }
  }

  async function requestRecipe() {
    if (isLoading) return
    try {
      if (!isResultOpen) pantryStartRef.current = pantryRef.current?.getBoundingClientRect().left ?? null
      setStatus("loading")
      const recipeMarkdown = await getRecipe(ingredients)
      setRecipe(recipeMarkdown)
      setStatus("done")
    } catch (error) {
      console.error("[chef-claude]", error)
      setStatus("error")
    }
  }

  return (
    <main className={isResultOpen ? "chef-main has-result" : "chef-main"}>
      <section className="pantry" ref={pantryRef} aria-labelledby="pantry-title">
        <h1 id="pantry-title" className="pantry-title">What's in your kitchen?</h1>
        <p className="pantry-lead">Add at least {MIN_INGREDIENTS} ingredients and Chef Claude suggests a recipe.</p>

        <form className="composer" onSubmit={handleSubmit} noValidate>
          <label className="composer-field">
            <span className="sr-only">Ingredient</span>
            <input
              ref={inputRef}
              type="text"
              name="ingredient"
              autoComplete="off"
              placeholder="e.g. oregano"
              aria-describedby="ingredient-hint"
              value={ingredient}
              onChange={handleChange}
            />
          </label>
          <button className="chef-button chef-button-primary" type="submit">Add</button>
        </form>
        <p
          id="ingredient-hint"
          className={hint.isError ? "composer-hint is-error" : "composer-hint"}
          aria-live="polite"
        >
          {hint.text}
        </p>

        <div className="suggestions">
          <span className={remainingSuggestions.length ? "" : "is-hidden"}>Try:</span>
          {remainingSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              className="suggestion"
              onClick={() => addIngredient(suggestion)}
            >
              + {suggestion}
            </button>
          ))}
        </div>

        <div className="pantry-head">
          <h2>Ingredients on hand</h2>
          <span className="pantry-count">
            {ingredients.length} {ingredients.length === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="chips-area">
          {ingredients.length === 0 ? (
            <p className="pantry-empty">Your list is empty. Start with something you already have.</p>
          ) : (
            <ul className="chips" aria-label="Ingredients on hand">
              {ingredients.map((item) => (
                <li key={item} className={leaving.includes(item) ? "chip is-leaving" : "chip"}>
                  <span>{item}</span>
                  <button
                    type="button"
                    className="chip-remove"
                    aria-label={`Remove ${item}`}
                    onClick={() => removeIngredient(item)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pantry-foot">
          {isReady ? (
            <div className="recipe-cta">
              <div>
                <h3>Ready for a recipe?</h3>
                <p>Chef Claude will use some or all of your ingredients.</p>
              </div>
              <button
                className="chef-button chef-button-primary"
                type="button"
                onClick={requestRecipe}
                aria-busy={isLoading}
              >
                {isLoading ? "Cooking..." : "Get a recipe"}
              </button>
            </div>
          ) : (
            <div className="progress">
              <div className="progress-bar" aria-hidden="true">
                {Array.from({ length: MIN_INGREDIENTS }, (_, index) => (
                  <span key={index} className={index < ingredients.length ? "is-on" : ""} />
                ))}
              </div>
              <p>{missing === 1 ? "1 more to unlock a recipe" : `${missing} more to unlock a recipe`}</p>
            </div>
          )}
        </div>
      </section>

      {isResultOpen && (
        <section className="result" ref={resultRef} aria-live="polite" aria-label="Recipe">
          {status === "loading" && <RecipeSkeleton />}
          {status === "error" && <RecipeError onRetry={requestRecipe} />}
          {status === "done" && <RecipeCard recipe={recipe} onAnother={requestRecipe} />}
        </section>
      )}

    </main>
  )
}
