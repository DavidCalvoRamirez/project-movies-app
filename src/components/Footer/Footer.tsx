import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <h2 className="footer__title">CyberVision</h2>
        <p className="footer__description">
          Explora películas, descubre historias y comparte tu opinión.
        </p>
      </div>

      <div className="footer__bottom">
        <p>© 2026 CyberVision. Todos los derechos reservados.</p>
        <p>Desarrollado por David Ramírez</p>
      </div>
    </footer>
  );
}
