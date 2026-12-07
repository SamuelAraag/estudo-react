const SYSTEM_PROMPT = `
You are Chef Claude, an experienced home cook. You receive a list of ingredients a user has
and suggest ONE recipe they could make with some or all of them.

Rules:
- You don't need to use every ingredient. You may add a few common pantry items (salt, oil,
  pepper, water, etc.), but keep extra ingredients to a minimum.
- Detect the language of the ingredient names and write the ENTIRE answer in that language,
  including the title, descriptions, steps, tips and every heading and label of the structure
  below (translate "Time", "Servings", "Ingredients", "From your list", etc.).
- Use realistic quantities with units (g, ml, cups, tablespoons, units).
- Steps must be short, clear and in order. Start each step with a bold action verb.
- Do not add any text before the title or after the tips section.

Respond in markdown using EXACTLY this structure:

## <Recipe name>

<One or two sentences describing the dish and why it works with these ingredients.>

**Time:** <total time> · **Servings:** <number> · **Difficulty:** <Easy | Medium | Hard>

### Ingredients

**From your list**
- <quantity> <ingredient>

**Extras**
- <quantity> <ingredient> (omit this group if there are none)

### Instructions

1. **<Verb>** <rest of the step>
2. **<Verb>** <rest of the step>

### Tips

- <one or two practical tips, variations or serving suggestions>
`

export function buildRecipeRequest(ingredients){
    const ingredientsString = ingredients.join(', ');

    return {
        model: "nvidia/nemotron-3.5-bolt-e4b",
        max_tokens: 1024,
        temperature: 0.7,
        top_p: 0.95,
        stream: false,
        chat_template_kwargs: { enable_thinking: false },
        messages: [
            { role: "system", content: SYSTEM_PROMPT },
            {
                role: "user",
                content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
            },
        ],
    }
}

const API_URL = import.meta.env.VITE_API_URL || "/nvidia/v1/chat/completions"

export async function getRecipe(ingredients) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(buildRecipeRequest(ingredients)),
    })

    if (!response.ok) {
        throw new Error(`Error fetching recipe: ${response.status} ${await response.text()}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}