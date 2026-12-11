// Computed once when the module loads (keeps the component render pure).
const CURRENT_YEAR = new Date().getFullYear();

/** Simple site footer. */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {CURRENT_YEAR} VibeTrip · Plan outings that match your mood.</p>
      </div>
    </footer>
  );
}

export default Footer;
