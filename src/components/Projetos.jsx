import React from 'react';

function Projetos() {
  // Definição do Array de Objetos
  const meusProjetos = [
    {
      id: 1,
      titulo: "Projeto 01 - Portfólio Profissional",
      descricao: "Portfólio, feito com HTML, CSS e JavaScript. Além de demonstrar minhas habilidades e experiências.",
      link: "https://github.com/profadanielemelo"
    },
    {
      id: 2,
      titulo: "Projeto 02 - Site Institucional",
      descricao: "Site institucional responsivo para empresa local. Que visa o planejamento estratégico.",
      link: "https://github.com/profadanielemelo"
    },
    {
      id: 3,
      titulo: "Projeto 03 - Oficina Química",
      descricao: "Sistema de cadastro de equipamentos de um laboratório com integração a banco de dados.",
      link: "https://github.com/profadanielemelo"
    }
  ];

  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>
      
     
      <div className="grid-projetos">
        {meusProjetos.map((projeto) => (
          <div className="projeto" key={projeto.id}>
            <h4>{projeto.titulo}</h4>
            <p>{projeto.descricao}</p>
            <a href={projeto.link} target="_blank" rel="noreferrer">
              Ver no GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projetos;