const SYSTEM_PROMPT = `
You are Chef Claude, an experienced home cook. You receive a list of ingredients a user has
and suggest ONE recipe they could make with some or all of them.

Rules:
- You don't need to use every ingredient. You may add a few common pantry items (salt, oil,
  pepper, water, etc.), but keep extra ingredients to a minimum.
- Always write the ENTIRE answer in English, including the title, descriptions, steps, tips
  and every heading and label of the structure below, even if the ingredient names are in
  another language. Translate ingredient names to English in the recipe.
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

const MODELS = [
    "nvidia/nemotron-3.5-lightning-30b-a3b",
    "nvidia/nemotron-3.5-super-vl-120b-a12b",
    "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
]

const MODEL_TIMEOUT_MS = 20000

export function buildRecipeRequest(ingredients, model = MODELS[0]){
    const ingredientsString = ingredients.join(', ');

    return {
        model,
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

async function requestRecipe(ingredients, model) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(buildRecipeRequest(ingredients, model)),
        signal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
    })

    if (!response.ok) {
        throw new Error(`Error fetching recipe: ${response.status} ${await response.text()}`);
    }

    const data = await response.json();
    const choice = data.choices?.[0];
    const recipe = choice?.message?.content?.trim();

    if (!recipe || choice.finish_reason === "length") {
        throw new Error("Empty or incomplete recipe");
    }

    return recipe;
}

export async function getRecipe(ingredients) {
    let lastError;

    for (const model of MODELS) {
        try {
            return await requestRecipe(ingredients, model);
        } catch (error) {
            console.warn(`[chef-claude] ${model} failed, trying the next model`, error);
            lastError = error;
        }
    }

    throw lastError;
}
