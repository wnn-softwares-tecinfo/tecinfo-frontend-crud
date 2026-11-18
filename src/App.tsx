import { useState } from 'react';
import './App.css';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import { Link } from 'react-router';
import { RoutesNames } from './globals';
import { useLoginMutation, useGetVendedoresQuery } from './api';

function App() {
  const [count, setCount] = useState(0);

  const [fazerLogin, { data: loginData, isLoading: loginLoading, error: loginError }] = useLoginMutation();
  const { data: vendedores, isLoading: vendedoresLoading } = useGetVendedoresQuery();

  const handleLoginTeste = async () => {
    try {
      await fazerLogin({
        email: 'admin@mrconstrucao.com.br',
        senha: 'tecinfo2026',
      }).unwrap();
    } catch (err) {
      console.error('Falha no login:', err);
    }
  };

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>MR - Material de Construção</h1>
          <p>Base inicial do Front-end com RTK Query</p>

          <div style={{ margin: '15px 0' }}>
            <Link
              style={{
                textDecoration: 'none',
                background: '#2563eb',
                color: '#fff',
                padding: '8px 16px',
                borderRadius: '6px',
                display: 'inline-block',
              }}
              to={RoutesNames.productsRegister}
            >
              Ir para Produtos ➔
            </Link>
          </div>
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>

     
        <div
          style={{
            marginTop: '30px',
            padding: '20px',
            background: '#242424',
            borderRadius: '8px',
            textAlign: 'left',
            maxWidth: '650px',
            width: '100%',
          }}
        >
          <h3>🔑 Autenticação e Usuários (RTK Query API)</h3>

          <button
            type="button"
            onClick={handleLoginTeste}
            disabled={loginLoading}
            style={{
              background: '#059669',
              color: '#fff',
              border: 'none',
              padding: '8px 14px',
              borderRadius: '4px',
              cursor: 'pointer',
              marginBottom: '10px',
            }}
          >
            {loginLoading ? 'Autenticando...' : 'Testar Login (Admin)'}
          </button>

          {loginError && (
            <div style={{ color: '#f87171', marginBottom: '10px' }}>
              <strong>Erro de autenticação:</strong>
              <pre>{JSON.stringify(loginError, null, 2)}</pre>
            </div>
          )}

          {loginData && (
            <div style={{ marginBottom: '15px' }}>
              <span style={{ color: '#4ade80' }}>✓ Token JWT recebido e salvo:</span>
              <pre
                style={{
                  background: '#111',
                  color: '#4ade80',
                  padding: '10px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  overflowX: 'auto',
                }}
              >
                {JSON.stringify(loginData, null, 2)}
              </pre>
            </div>
          )}

          <div style={{ marginTop: '15px' }}>
            <h4>👥 Lista de Vendedores da API:</h4>
            {vendedoresLoading ? (
              <p>Carregando vendedores...</p>
            ) : (
              <pre
                style={{
                  background: '#111',
                  color: '#38bdf8',
                  padding: '10px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  overflowX: 'auto',
                }}
              >
                {JSON.stringify(vendedores, null, 2)}
              </pre>
            )}
          </div>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank" rel="noreferrer">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank" rel="noreferrer">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank" rel="noreferrer">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
