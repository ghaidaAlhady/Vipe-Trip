/**
 * Photo credits: every destination photo with its author and licence
 * (required by the Creative Commons BY licences).
 */
import { ExternalLink } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { PHOTO_LIST } from '../data/photos';

function CreditsPage() {
  return (
    <div className="container">
      <PageHeader
        title="Photo credits"
        subtitle="Destination photos come from Wikimedia Commons under free licences. Place photos in Explore are loaded live from each place's own Wikidata entry and credited on the card."
      />
      <ul className="grid credits-list">
        {PHOTO_LIST.map((photo) => (
          <li key={photo.id} className="card stack">
            <img src={photo.src} alt={photo.alt} loading="lazy" className="credits-list__image" />
            <p className="text-title-md">{photo.alt}</p>
            <p className="text-body-md text-muted">
              By {photo.author} ·{' '}
              {photo.licenseUrl ? (
                <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
                  {photo.license}
                </a>
              ) : (
                photo.license
              )}
            </p>
            <a className="link-arrow" href={photo.sourceUrl} target="_blank" rel="noreferrer">
              View source <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only"> (opens Wikimedia Commons in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CreditsPage;
