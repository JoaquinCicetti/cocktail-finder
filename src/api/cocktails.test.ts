import { describe, expect, it } from 'vitest';
import { toCocktail } from './cocktails';

describe('toCocktail', () => {
    it('pairs each ingredient with its measure and skips the empty slots', () => {
        const cocktail = toCocktail({
            idDrink: '11007',
            strDrink: 'Margarita',
            strDrinkThumb: 'https://example.com/margarita.jpg',
            strInstructions: 'Shake.',
            strCategory: 'Ordinary Drink',
            strGlass: 'Cocktail glass',
            strIngredient1: 'Tequila',
            strMeasure1: '1 1/2 oz ',
            strIngredient2: 'Salt',
            strMeasure2: null,
            strIngredient3: null,
            strIngredient4: '',
        });

        expect(cocktail.ingredients).toEqual([
            { name: 'Tequila', measure: '1 1/2 oz' },
            { name: 'Salt', measure: '' },
        ]);
        expect(cocktail).toMatchObject({ id: '11007', name: 'Margarita', glass: 'Cocktail glass' });
    });
});
