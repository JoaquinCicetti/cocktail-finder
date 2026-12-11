import MorphingIcon from '../MorphingIcon/MorphingIcon';
import './ToggleButton.scss';

interface Props {
    checked: boolean;
    toggle: () => void;
}

function ToggleButton({ checked, toggle }: Props) {
    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Light theme"
            aria-pressed={checked}
            className="toggleButton"
        >
            <MorphingIcon width={32} height={32} icon={checked ? 'sun' : 'moon'} />
        </button>
    );
}

export default ToggleButton;
