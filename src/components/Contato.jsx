import React from 'react';

function Contato() {
  return (
    <section id="contato">
      <h2>Contato</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="nome">Nome:</label>
        <input type="text" id="nome" required />

        <label htmlFor="email">Email:</label>
        <input type="email" id="email" required />

        <label htmlFor="mensagem">Envie sua mensagem:</label>
        <textarea id="mensagem" rows="5" required></textarea>

        <button type="submit">Enviar</button>
      </form>
    </section>
  );
}

export default Contato;