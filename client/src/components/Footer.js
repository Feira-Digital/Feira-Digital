import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {currentYear} Feira Digital: Direto da Terra. Todos os direitos reservados.</p>
        <p>Desenvolvido por Alunos - Universidade Católica de Santos</p>
      </div>
    </footer>
  );
}

export default Footer;
