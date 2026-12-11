/**
 * Home: short introduction, mood options and buttons to discover places or groups.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MoodSelector from '../components/common/MoodSelector';

function HomePage() {
  const navigate = useNavigate();
  const [mood, setMood] = useState('');

  // Picking a mood takes the user straight to Explore with that mood selected.
  function handleMoodChange(moodId) {
    setMood(moodId);
    navigate(`/explore?mood=${moodId}`);
  }

  return (
    <>
      <section className="card" style={{ marginBottom: '1.5rem' }}>
        <h1>Plan outings that match your vibe</h1>
        <p>
          Tell VibeTrip how you feel, where you are and how much time and budget you have. We
          suggest places that fit, and help you find people who want the same kind of outing.
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Link to="/explore" className="btn btn--primary">
            Discover places
          </Link>
          <Link to="/groups" className="btn btn--secondary">
            Find groups
          </Link>
        </div>
      </section>

      <section>
        <h2>How are you feeling today?</h2>
        <MoodSelector value={mood} onChange={handleMoodChange} />
      </section>
    </>
  );
}

export default HomePage;
