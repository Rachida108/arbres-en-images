const Footer = () => {
  return (
    <footer className="site-footer">
      <p>
        &copy; {new Date().getFullYear()} Arbres en Images. Tous droits
        réservés.
      </p>
      <nav>
        <ul>
          <li>
            <a href="/contact">Contact</a>
          </li>
          <li>
            <a href="/privacy">Mentions légales</a>
          </li>
        </ul>
      </nav>
    </footer>
  );
};

export default Footer;
