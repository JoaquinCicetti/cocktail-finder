import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { App } from './components';
import { ThemeProvider } from './contexts/theme';
import { store } from './store/store';
import './index.scss';

const root = document.getElementById('root');
if (!root) {
    throw new Error('The page is missing its #root element');
}

createRoot(root).render(
    <StrictMode>
        <Provider store={store}>
            <ThemeProvider>
                <App />
            </ThemeProvider>
        </Provider>
    </StrictMode>,
);
