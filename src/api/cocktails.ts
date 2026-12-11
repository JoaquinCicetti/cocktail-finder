const SEARCH_URL = 'https://www.thecocktaildb.com/api/json/v1/1/search.php';
const MAX_INGREDIENTS = 15;

export interface Ingredient {
    name: string;
    measure: string;
}

export interface Cocktail {
    id: string;
    name: string;
    thumb: string;
    instructions: string;
    category: string;
    glass: string;
    ingredients: Ingredient[];
}

/** The API sends 15 numbered ingredient and measure fields, most of them null. */
export type ApiDrink = Record<string, string | null>;

interface ApiResponse {
    drinks: ApiDrink[] | null;
}

function ingredientsOf(drink: ApiDrink): Ingredient[] {
    const ingredients: Ingredient[] = [];
    for (let position = 1; position <= MAX_INGREDIENTS; position += 1) {
        const name = drink[`strIngredient${position}`]?.trim();
        if (!name) {
            continue;
        }
        const measure = drink[`strMeasure${position}`]?.trim() ?? '';
        ingredients.push({ name, measure });
    }
    return ingredients;
}

export function toCocktail(drink: ApiDrink): Cocktail {
    return {
        id: drink.idDrink ?? '',
        name: drink.strDrink ?? '',
        thumb: drink.strDrinkThumb ?? '',
        instructions: drink.strInstructions ?? '',
        category: drink.strCategory ?? '',
        glass: drink.strGlass ?? '',
        ingredients: ingredientsOf(drink),
    };
}

export async function searchCocktails(term: string, signal: AbortSignal): Promise<Cocktail[]> {
    const query = new URLSearchParams({ s: term });
    const response = await fetch(`${SEARCH_URL}?${query}`, { signal });
    if (!response.ok) {
        throw new Error(`The cocktail API answered ${response.status}`);
    }
    const body: ApiResponse = await response.json();
    const drinks = body.drinks ?? [];
    return drinks.map(toCocktail);
}
