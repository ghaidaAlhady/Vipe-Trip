/**
 * Profile: user details, saved outings and joined/created groups.
 * FOUNDATION VERSION - editing, saved plans and groups come in later phases.
 */
import PageHeader from '../components/common/PageHeader';
import { useAuth } from '../hooks/useAuth';

function ProfilePage() {
  const { user } = useAuth();

  return (
    <>
      <PageHeader title="My profile" subtitle="Your profile is private by default." />
      <section className="card">
        <p>
          <strong>Name:</strong> {user.displayName || '—'}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </section>
      <p className="placeholder-note">
        Profile editing, saved outings and your groups will appear here.
      </p>
    </>
  );
}

export default ProfilePage;
