/**
 * Create Group: form for mood, city, date, maximum participants and description.
 * PLACEHOLDER - implemented in Phase 3 (social groups).
 */
import PageHeader from '../components/common/PageHeader';
import { MAX_GROUP_SIZE } from '../utils/constants';

function CreateGroupPage() {
  return (
    <>
      <PageHeader title="Create a group" subtitle={`Plan an outing for up to ${MAX_GROUP_SIZE} people.`} />
      <p className="placeholder-note">The create-group form will appear here.</p>
    </>
  );
}

export default CreateGroupPage;
