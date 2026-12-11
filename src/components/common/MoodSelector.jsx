import { MOODS } from '../../utils/constants';
import './MoodSelector.css';

/**
 * Lets the user pick one mood. Rendered as a group of toggle buttons.
 * @param {string} value Selected mood id
 * @param {(moodId:string) => void} onChange
 */
function MoodSelector({ value, onChange }) {
  return (
    <div className="mood-selector" role="group" aria-label="Choose your mood">
      {MOODS.map((mood) => (
        <button
          key={mood.id}
          type="button"
          className={`mood-card ${value === mood.id ? 'mood-card--active' : ''}`}
          aria-pressed={value === mood.id}
          onClick={() => onChange(mood.id)}
        >
          <span className="mood-card__icon" aria-hidden="true">
            {mood.icon}
          </span>
          <span className="mood-card__label">{mood.label}</span>
          <span className="mood-card__description">{mood.description}</span>
        </button>
      ))}
    </div>
  );
}

export default MoodSelector;
