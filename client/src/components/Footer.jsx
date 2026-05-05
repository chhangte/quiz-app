import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <p>WebQuiz - An Online Quiz Platform</p>
          <div className="footer-links">
            <a href="#">About</a>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
          </div>
        </div>
        <div style={{textAlign: 'center', marginTop: '2rem', fontSize: '0.8rem'}}>
          Copyrighted 2026 WebQuiz
        </div>
      </div>
    </footer>
  );
};

export default Footer;
