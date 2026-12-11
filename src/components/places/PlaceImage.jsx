/**
 * Image area of a place card.
 * - If the place has a verified photo (linked through its own Wikidata entry), show it with credit.
 * - Otherwise show a clearly generic illustration for its category (never a random photo).
 */
import {
  Coffee,
  Dumbbell,
  Film,
  Landmark,
  MapPin,
  Mountain,
  ShoppingBag,
  Trees,
  Utensils,
} from 'lucide-react';
import PhotoCredit from '../common/PhotoCredit';

const GROUP_ICONS = {
  'Parks & nature': Trees,
  Heritage: Landmark,
  'Museums & arts': Landmark,
  Entertainment: Film,
  'Sports & active': Dumbbell,
  'Cafés & food': Coffee,
  Shopping: ShoppingBag,
};

function PlaceImage({ place, photo }) {
  if (photo) {
    return (
      <div className="place-image">
        <img src={photo.url} alt={`Photo of ${place.name}`} loading="lazy" />
        <PhotoCredit photo={photo} className="place-image__credit" />
      </div>
    );
  }

  let Icon = GROUP_ICONS[place.info.group] || MapPin;
  if (place.info.label === 'Mountain') Icon = Mountain;
  if (place.info.label === 'Restaurant') Icon = Utensils;

  return (
    <div className={`place-image place-image--generic place-image--${place.mood}`}>
      <Icon size={44} strokeWidth={1.5} aria-hidden="true" />
      <span className="place-image__note">Generic {place.info.label.toLowerCase()} illustration</span>
    </div>
  );
}

export default PlaceImage;
