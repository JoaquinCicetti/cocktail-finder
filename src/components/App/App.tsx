import { useTheme } from '../../hooks';
import AnimatedList from '../AnimatedList/AnimatedList';
import Favorites from '../Favorites/Favorites';
import Searcher from '../Searcher/Searcher';
import ToggleButton from '../ToggleButton/ToggleButton';
import './App.scss';

function App() {
    const { theme, Themes, toggleTheme } = useTheme();
    const isLight = theme === Themes.light;

    return (
        <div className={isLight ? 'theme-light' : 'theme-dark'}>
            <main className="container">
                <h1 className="visuallyHidden">Cocktail finder</h1>
                <ToggleButton checked={isLight} toggle={toggleTheme} />
                <Favorites />
                <Searcher />
                <AnimatedList />
            </main>
        </div>
    );
}

export default App;
