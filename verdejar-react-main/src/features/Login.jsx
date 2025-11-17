import "../css/index.css";
import "../css/login.css";
import Header from "../components/header";
import Footer from "../components/footer";
import { Link } from "react-router-dom";
function Login() {
  return (
    <>
      <Header />
      <main className="login-main">
        <div className="container container-login">
          <div className="login-form">
            <h2>Login</h2>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              placeholder="exemplo@exemplo.com"
              name="email"
              required
            />
            <label for="password">Senha:</label>
            <input
              type="password"
              id="password"
              placeholder="••••••••••••••"
              name="password"
              required
            />

            <div className="checkbox-container">
              <input type="checkbox" id="remember-me" name="remember-me" />
              <label for="remember-me">Lembrar-me</label>
            </div>

            <button type="submit">Entrar</button>
            <p className="create-account">
              Não tem uma conta?{" "}
              <Link to="/criar-conta" className="link-text" target="_top">
                Crie aqui
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Login;
