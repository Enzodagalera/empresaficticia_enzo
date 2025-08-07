import Navbar from '../componentes/Navbar/Navbar';
import Banner from '../componentes/Banner/Banner';
import Footer from '../componentes/Footer/Footer';
import './Pages.css';

const Home = () => {
  return (
    <div className="page-container">
      <Navbar />
      <Banner />
      <main className="page-content">
        <h2>Bem-vindo à AI Solutions</h2>
        <p>
          Somos líderes em soluções de inteligência artificial, oferecendo tecnologias 
          inovadoras que transformam dados em insights valiosos para o seu negócio.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default Home;