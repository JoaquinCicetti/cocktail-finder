import packageInfo from '../../../package.json';
import { SearchStatus } from '../../store/searchSlice';
import './Info.scss';

interface Props {
    status: SearchStatus;
}

const SHOWN_DEPENDENCIES = ['react', '@reduxjs/toolkit', 'react-redux', 'motion'] as const;
const SHOWN_TOOLS = ['vite', 'sass', 'typescript'] as const;

function withoutRange(version: string) {
    return version.replace(/^[\^~]/, '');
}

function Info({ status }: Props) {
    return (
        <div className="info" aria-live="polite">
            {status === 'fetching' && <span>Searching...</span>}
            {status === 'empty' && <span>No result</span>}
            {status === 'failed' && <span>The cocktail API did not answer. Try again.</span>}
            {status === 'initial' && (
                <div className="about">
                    <img src="/logo-256.png" alt="" className="logo" />
                    <b className="appName">Cocktail Finder</b>
                    <hr />
                    {SHOWN_DEPENDENCIES.map(name => (
                        <p className="version" key={name}>
                            {name}: {withoutRange(packageInfo.dependencies[name])}
                        </p>
                    ))}
                    {SHOWN_TOOLS.map(name => (
                        <p className="version" key={name}>
                            {name}: {withoutRange(packageInfo.devDependencies[name])}
                        </p>
                    ))}
                    <hr />
                    <a
                        className="version"
                        href="https://www.thecocktaildb.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        API
                    </a>
                </div>
            )}
        </div>
    );
}

export default Info;
