/**
 * Groups: list of outings showing mood, date, city and available spots.
 * PLACEHOLDER - implemented in Phase 3 (social groups).
 */
import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';

function GroupsPage() {
  return (
    <>
      <PageHeader title="Groups" subtitle="Join outings with people who share your mood.">
        <Link to="/groups/new" className="btn btn--primary">
          Create group
        </Link>
      </PageHeader>
      <p className="placeholder-note">
        Group listing with mood, city and date filters will appear here.
      </p>
    </>
  );
}

export default GroupsPage;
