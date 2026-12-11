import { motion } from 'motion/react';
import { useState } from 'react';
import { toggleFavorite } from '../../store/favoritesSlice';
import { useAppDispatch, useAppSelector } from '../../store/store';
import Info from '../Info/Info';
import CocktailItem from './CocktailItem';
import './AnimatedList.scss';

const LIST = {
    exit: { opacity: 0 },
    enter: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

function AnimatedList() {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const dispatch = useAppDispatch();
    const list = useAppSelector(state => state.search.list);
    const status = useAppSelector(state => state.search.status);
    const favorites = useAppSelector(state => state.favorites);

    if (status !== 'fetched') {
        return (
            <div className="animatedList">
                <Info status={status} />
            </div>
        );
    }

    return (
        <div className="animatedList">
            <motion.ul variants={LIST} initial="exit" animate="enter">
                {list.map(cocktail => {
                    const { id, name, thumb } = cocktail;
                    const isExpanded = id === expandedId;

                    return (
                        <CocktailItem
                            key={id}
                            cocktail={cocktail}
                            isExpanded={isExpanded}
                            isFavorite={favorites.some(favorite => favorite.id === id)}
                            onToggleExpanded={() => setExpandedId(isExpanded ? null : id)}
                            onToggleFavorite={() => dispatch(toggleFavorite({ id, name, thumb }))}
                        />
                    );
                })}
            </motion.ul>
        </div>
    );
}

export default AnimatedList;
