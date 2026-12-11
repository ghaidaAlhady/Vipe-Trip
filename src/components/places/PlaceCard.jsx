/** Shows the basic details of one suggested place. */

/** Turns a category into a short label, e.g. "entertainment.theme_park" -> "theme park". */
function getCategoryLabel(category) {
  return category ? category.split('.').pop().replace(/_/g, ' ') : '';
}

function PlaceCard({ place }) {
  const categoryLabel = getCategoryLabel(place.category);

  return (
    <article className="card">
      <h3>{place.name}</h3>
      {place.localName && (
        <p lang="ar" dir="auto">
          {place.localName}
        </p>
      )}
      {categoryLabel && <p className="placeholder-note">{categoryLabel}</p>}
      <p>{place.address}</p>
    </article>
  );
}

export default PlaceCard;
