
import Navbar from '../componentes/Navbar/Navbar';
import Banner from '../componentes/Banner/Banner';
import Footer from '../componentes/Footer/Footer';
import './Pages.css';

const Services = () => {
  return (
    <div className="page-container">
      <Navbar />
      <Banner />
      <main className="page-content">
        <h2>Nossos Serviços</h2>
        <p>
          Oferecemos uma gama completa de serviços de IA, incluindo machine learning, 
          processamento de linguagem natural, visão computacional e análise preditiva.
        </p>
        <div className="services-grid">
          <div className="service-card">
            <h3>Aprendizado de máquina</h3>
            <p>Modelos preditivos personalizados para seu negócio.</p>
          </div>
          <div className="service-card">
            <h3>NLP</h3>
            <p>Processamento de linguagem natural para análise de sentimentos.</p>
          </div>
          <div className="service-card">
            <h3>Visão Computacional</h3>
            <p>Reconhecimento de imagens e vídeos para automação.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Services;