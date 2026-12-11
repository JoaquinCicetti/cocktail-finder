import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import favoritesReducer, { toggleFavorite } from './favoritesSlice';
import searchReducer, { clearCocktails, search } from './searchSlice';

function testStore() {
    return configureStore({ reducer: { search: searchReducer, favorites: favoritesReducer } });
}

function answerWith(drinks: unknown, delayMs: number) {
    return new Promise<Response>(resolve => {
        setTimeout(() => resolve(Response.json({ drinks })), delayMs);
    });
}

afterEach(() => vi.unstubAllGlobals());

describe('search', () => {
    it('keeps the latest search when an older one answers last', async () => {
        const fetchMock = vi
            .fn()
            .mockReturnValueOnce(answerWith([{ idDrink: '1', strDrink: 'Slow' }], 30))
            .mockReturnValueOnce(answerWith([{ idDrink: '2', strDrink: 'Fast' }], 5));
        vi.stubGlobal('fetch', fetchMock);
        const store = testStore();

        const older = store.dispatch(search('mar'));
        const newer = store.dispatch(search('marg'));
        await Promise.all([older, newer]);

        expect(store.getState().search.list.map(cocktail => cocktail.name)).toEqual(['Fast']);
    });

    it('reports empty when the API has no drinks, and failed when it breaks', async () => {
        const store = testStore();
        vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(Response.json({ drinks: null })));
        await store.dispatch(search('zzzz'));
        expect(store.getState().search.status).toBe('empty');

        vi.stubGlobal('fetch', vi.fn().mockRejectedValueOnce(new Error('offline')));
        await store.dispatch(search('vodka'));
        expect(store.getState().search.status).toBe('failed');
    });

    it('escapes what the user typed', async () => {
        const fetchMock = vi.fn().mockResolvedValue(Response.json({ drinks: null }));
        vi.stubGlobal('fetch', fetchMock);

        await testStore().dispatch(search('gin & tonic'));

        expect(fetchMock.mock.calls[0][0]).toContain('s=gin+%26+tonic');
    });

    it('goes back to the start when cleared', () => {
        const store = testStore();
        store.dispatch(clearCocktails());
        expect(store.getState().search.status).toBe('initial');
    });
});

describe('favourites', () => {
    it('adds a cocktail once and removes it on the second toggle', () => {
        const store = testStore();
        const margarita = { id: '11007', name: 'Margarita', thumb: 'm.jpg' };

        store.dispatch(toggleFavorite(margarita));
        expect(store.getState().favorites).toEqual([margarita]);

        store.dispatch(toggleFavorite(margarita));
        expect(store.getState().favorites).toEqual([]);
    });
});
