import { AnimatePresence, motion } from 'motion/react';
import { toggleFavorite } from '../../store/favoritesSlice';
import { useAppDispatch, useAppSelector } from '../../store/store';
import './Favorites.scss';

const HIDDEN = { opacity: 0, scale: 0.6 };
const SHOWN = { opacity: 1, scale: 1 };

function Favorites() {
    const favorites = useAppSelector(state => state.favorites);
    const dispatch = useAppDispatch();

    if (favorites.length === 0) {
        return <div className="favoritesList">No favourites yet</div>;
    }

    return (
        <div className="favoritesList">
            <ul aria-label="Favourites">
                <AnimatePresence initial={false}>
                    {favorites.map(favorite => (
                        <motion.li key={favorite.id} initial={HIDDEN} animate={SHOWN} exit={HIDDEN}>
                            <button
                                type="button"
                                className="favorite"
                                title={`Remove ${favorite.name}`}
                                aria-label={`Remove ${favorite.name} from favourites`}
                                onClick={() => dispatch(toggleFavorite(favorite))}
                            >
                                <img className="thumb" src={favorite.thumb} alt="" />
                            </button>
                        </motion.li>
                    ))}
                </AnimatePresence>
            </ul>
        </div>
    );
}

export default Favorites;
