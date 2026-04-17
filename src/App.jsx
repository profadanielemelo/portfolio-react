import React, { useState } from 'react';
import './App.css';
import Projetos from './components/Projetos';
import Contato from './components/Contato';

function App() {
  // Lógica para o Tema (Substitui o seu script.js)
  const [temaClaro, setTemaClaro] = useState(false);

  const alternarTema = () => {
    setTemaClaro(!temaClaro);
  };

  return (
    <div className={temaClaro ? "claro" : ""}>
      <div className="container-fluid p-0" style={{ minHeight: '100vh' }}>
        
        {/* Menu de Navegação */}
        <div className="row g-0 px-5">
          <nav className="nav nav-underline p-4 gap-5">
            <a className="nav-link" href="#">Home</a>
            <a className="nav-link" href="#sobre">Sobre</a>
            <a className="nav-link" href="#projetos">Projetos</a>
            <a className="nav-link" href="#contato">Contato</a>
            <button id="temaBtn" onClick={alternarTema} style={{ cursor: 'pointer' }}>
              <i className={temaClaro ? "bi bi-moon" : "bi bi-sun"}></i>
              {temaClaro ? " Escuro" : " Claro"}
            </button>
          </nav>
        </div>

        {/* Hero Section */}
        <header>
          <div className="container-1"></div>
          <img src="img/dani.jpg" className="minha-foto" alt="Daniele Melo" />
          <h1>Daniele Melo</h1>
          <p>
            Desenvolvedora de aplicações para a web.<br />
            Em constante evolução, criando soluções digitais <br />
            com foco em prática, inovação e eficiência.
          </p>
        </header>
        {/* Seção Sobre */}
        <section className="sobre" id="sobre">
          <div className="parte branca">
            <img src="img/dani.jpg" className="sobre-dani" alt="Daniele" />
            <h4>Formação Acadêmica</h4>
            <p id="p2">
              Sou formada em Licenciatura plena em Computação, técnica em Desenvolvimento de Sistemas 
              e atualmente curso Tecnólogo em Sistemas para Internet.
              Possuo especializações em Educação a Distância, Educação e Gestão do Ensino Superior.
            </p>
          </div>
          <div className="parte colorida">
            <h4 id='text-4'>Habilidades Técnicas</h4>
            <p id="p3">
              <strong>Back-end:</strong> Desenvolvimento com Node.js e integração de APIs.<br />
              <strong>Banco de Dados:</strong> Modelagem e persistência de dados utilizando o ORM Sequelize.<br />
              <strong>Front-end:</strong> Criação de interfaces web e páginas customizadas (HTML, CSS e JavaScript).<br />
              <strong>Lógica e Sistemas:</strong> Domínio em Lógica de Programação e Desenvolvimento de Sistemas.<br />
              <strong>Ambientes Virtuais (AVA):</strong> Administração e análise técnica dos sistemas Moodle e SIGAA.
            </p>
          </div>
        </section>

        
        <Projetos />

        
        <Contato />

        {/* Rodapé */}
        <footer className="footer">
          <div className="redes-sociais">
            <a href="https://facebook.com/" target="_blank" rel="noreferrer"><i className="bi bi-facebook"></i></a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer"><i className="bi bi-instagram"></i></a>
            <a href="https://linkedin.com/in/" target="_blank" rel="noreferrer"><i className="bi bi-linkedin"></i></a>
            <a href="https://github.com/" target="_blank" rel="noreferrer"><i className="bi bi-github"></i></a>
          </div>
          <p>&copy; 2026 - Portfólio Daniele Melo</p>
        </footer>
      </div>
    </div>
  );
}

export default App;