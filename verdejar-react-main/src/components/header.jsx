import "../css/header.css";
import "../css/index.css";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import icon from "../assets/icon.svg";

function Header({ headerName }) {
  return (
    <div>
      <nav>
        <ul className="list-header-config">
          <li>
            <Link to="/" target="_top">
              <img src={icon} alt="Icon" className="header-icon" />
            </Link>
          </li>
          <li>
            <Link to="/sobre" className="link-text" target="_top">
              Mais sobre nós
            </Link>
          </li>
          <li>
            <Link to="/publico-alvo" className="link-text" target="_top">
              Quem podemos ajudar
            </Link>
          </li>
          <li>
            <Link to="/fale-conosco" className="link-text" discover="render">
              Fale Conosco
            </Link>
          </li>

          {/* 👉 AQUI: botão da Calculadora */}
          <li>
            <Link to="/calculadora" className="link-text" target="_top">
              Calculadora Sustentável
            </Link>
          </li>

          <li>
            <div className="login">
              <Link to="/login" className="login-text" target="_top">
                Login | Criar Conta
              </Link>
            </div>
          </li>
        </ul>
      </nav>

      {headerName && (
        <div className="title-container">
          <h1>{headerName}</h1>
        </div>
      )}
    </div>
  );
}

Header.propTypes = {
  headerName: PropTypes.string.isRequired,
};

export default Header;

