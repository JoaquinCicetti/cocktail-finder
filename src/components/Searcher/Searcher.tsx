import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { useDebouncedValue } from '../../hooks';
import { clearCocktails, search } from '../../store/searchSlice';
import { useAppDispatch } from '../../store/store';
import MorphingIcon from '../MorphingIcon/MorphingIcon';
import './Searcher.scss';

const MIN_LETTERS = 3;
const TYPING_PAUSE_MS = 300;

function Searcher() {
    const [filter, setFilter] = useState('');
    const term = useDebouncedValue(filter.trim(), TYPING_PAUSE_MS);
    const dispatch = useAppDispatch();
    const input = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (term.length < MIN_LETTERS) {
            dispatch(clearCocktails());
            return;
        }
        const request = dispatch(search(term));
        return () => request.abort();
    }, [term, dispatch]);

    const onSearcherChange = (event: ChangeEvent<HTMLInputElement>) => {
        setFilter(event.target.value);
    };

    const clearSearcher = () => {
        setFilter('');
        dispatch(clearCocktails());
        input.current?.focus();
    };

    return (
        <div className="searcher" role="search">
            <input
                type="search"
                aria-label="Search cocktails"
                placeholder="Search your favorite cocktail"
                value={filter}
                onChange={onSearcherChange}
                ref={input}
                autoFocus
            />
            <button type="button" title="Clear" className="clearButton" onClick={clearSearcher}>
                <MorphingIcon icon={filter ? 'clear' : 'searching'} />
            </button>
        </div>
    );
}

export default Searcher;
