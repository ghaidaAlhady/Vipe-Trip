/** Shows the basic details of one suggested place. */
function PlaceCard({ place }) {
  // Turn "catering.cafe" into "cafe" for a short readable tag.
  const mainCategory = place.categories[0]?.split('.').pop()?.replace(/_/g, ' ');

  return (
    <article className="card">
      <h3>{place.name}</h3>
      {mainCategory && <p className="placeholder-note">{mainCategory}</p>}
      <p>{place.address}</p>
    </article>
  );
}

export default PlaceCard;
