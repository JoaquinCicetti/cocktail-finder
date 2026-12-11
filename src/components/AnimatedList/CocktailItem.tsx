import { motion } from 'motion/react';
import { Cocktail } from '../../api/cocktails';
import MorphingIcon from '../MorphingIcon/MorphingIcon';

interface Props {
    cocktail: Cocktail;
    isExpanded: boolean;
    isFavorite: boolean;
    onToggleExpanded: () => void;
    onToggleFavorite: () => void;
}

const FADE = { exit: { opacity: 0 }, enter: { opacity: 1 } };

function CocktailItem({
    cocktail,
    isExpanded,
    isFavorite,
    onToggleExpanded,
    onToggleFavorite,
}: Props) {
    const { name, thumb, instructions, category, glass, ingredients } = cocktail;
    const state = isExpanded ? 'expanded' : 'collapsed';
    const favoriteLabel = isFavorite
        ? `Remove ${name} from favourites`
        : `Add ${name} to favourites`;

    return (
        <motion.li className="animatedItem" variants={FADE}>
            <button
                type="button"
                className="details"
                aria-expanded={isExpanded}
                onClick={onToggleExpanded}
            >
                <img src={thumb} alt="" className="image" loading="lazy" width={120} height={120} />
                <span className={`description ${state}`}>
                    <span className="title">{name}</span>
                    <span className={`instructions ${state}`}>{instructions}</span>
                    {isExpanded && (
                        <span className="facts">
                            <span>
                                <span className="label">Category</span>
                                <b>{category}</b>
                            </span>
                            <span>
                                <span className="label">Glass</span>
                                <b>{glass}</b>
                            </span>
                            <span className="label">Ingredients</span>
                            {ingredients.map(ingredient => (
                                <span className="ingredient" key={ingredient.name}>
                                    {ingredient.name} {ingredient.measure}
                                </span>
                            ))}
                        </span>
                    )}
                </span>
            </button>
            <button
                type="button"
                className={`favoriteButton ${isFavorite ? 'active' : ''}`}
                aria-label={favoriteLabel}
                aria-pressed={isFavorite}
                title={favoriteLabel}
                onClick={onToggleFavorite}
            >
                <MorphingIcon width={22} height={22} icon="favorite" />
            </button>
        </motion.li>
    );
}

export default CocktailItem;
