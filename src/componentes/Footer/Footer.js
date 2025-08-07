import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} AI Solutions - Todos os direitos reservados</p>
      <div className="footer-links">
        <a href="/privacy">Política de Privacidade</a>
        <a href="/terms">Termos de Serviço</a>
      </div>
    </footer>
  );
};

export default Footer;