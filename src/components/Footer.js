import React from "react";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__text">
          Designed & built by <span className="accent">Júnior Nogueira</span>
        </p>
        <p className="footer__copy">© {year}</p>
      </div>
    </footer>
  );
}

export default Footer;
