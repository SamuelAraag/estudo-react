const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests 
a recipe they could make with some or all of those ingredients. You don't need to use 
every ingredient they mention in your recipe. The recipe can include additional ingredients 
they didn't mention, but try not to include too many extra ingredients. Format your response in 
markdown to make it easier to render to a web page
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