import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Cocktail, searchCocktails } from '../api/cocktails';

export type SearchStatus = 'initial' | 'fetching' | 'fetched' | 'empty' | 'failed';

interface SearchState {
    list: Cocktail[];
    status: SearchStatus;
    latestRequestId: string | null;
}

const initialState: SearchState = {
    list: [],
    status: 'initial',
    latestRequestId: null,
};

export const search = createAsyncThunk('search/run', (term: string, { signal }) =>
    searchCocktails(term, signal),
);

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        clearCocktails: () => initialState,
    },
    extraReducers: builder => {
        builder.addCase(search.pending, (state, action) => {
            state.status = 'fetching';
            state.latestRequestId = action.meta.requestId;
        });
        builder.addCase(search.fulfilled, (state, action) => {
            const isStale = action.meta.requestId !== state.latestRequestId;
            if (isStale) {
                return;
            }
            state.list = action.payload;
            state.status = action.payload.length > 0 ? 'fetched' : 'empty';
        });
        builder.addCase(search.rejected, (state, action) => {
            const isStale = action.meta.requestId !== state.latestRequestId;
            if (isStale || action.meta.aborted) {
                return;
            }
            state.list = [];
            state.status = 'failed';
        });
    },
});

export const { clearCocktails } = searchSlice.actions;
export default searchSlice.reducer;
