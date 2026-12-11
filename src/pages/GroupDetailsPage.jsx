/**
 * Group Details: member requests, participant list and suggested public meeting place.
 * PLACEHOLDER - implemented in Phase 3 (social groups).
 */
import { useParams } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';

function GroupDetailsPage() {
  const { groupId } = useParams();

  return (
    <>
      <PageHeader title="Group details" subtitle={`Group ID: ${groupId}`} />
      <p className="placeholder-note">
        Participants, join requests and the suggested public meeting place will appear here.
      </p>
    </>
  );
}

export default GroupDetailsPage;
