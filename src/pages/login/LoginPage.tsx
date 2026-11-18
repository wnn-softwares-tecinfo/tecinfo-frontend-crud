import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useLoginMutation } from '../../services/api';
import { RoutesNames } from '../../globals';
import { getErrorMessage } from '../../utils/errorHandler';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@mrconstrucao.com.br');
  const [senha, setSenha] = useState('tecinfo2026');
  const [erroMsg, setErroMsg] = useState<string | null>(null);

  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErroMsg(null);

    try {
      await login({ email, senha }).unwrap();
      navigate(RoutesNames.productsRegister);
    } catch (err: unknown) {
      setErroMsg(getErrorMessage(err, 'Falha ao autenticar. Verifique suas credenciais.'));
    }
  };

  const preencherAdmin = () => {
    setEmail('admin@mrconstrucao.com.br');
    setSenha('tecinfo2026');
  };

  const preencherVendedor = () => {
    setEmail('vendedor@mrconstrucao.com.br');
    setSenha('tecinfo2026');
  };

  return (
    <div className="mr-login-wrapper">
      <div className="mr-login-card">
        <div className="mr-login-header">
          <div className="mr-logo-placeholder large" />
          <h2>MR - MATERIAL DE CONSTRUÇÃO</h2>
          <p>Acesso ao Sistema Comercial</p>
        </div>

        {erroMsg && <div className="mr-alert-error">{erroMsg}</div>}

        <form onSubmit={handleSubmit} className="mr-login-form">
          <div className="mr-form-group">
            <label htmlFor="email">E-mail de Acesso:</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@mrconstrucao.com.br"
              required
            />
          </div>

          <div className="mr-form-group">
            <label htmlFor="senha">Senha:</label>
            <input
              id="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" disabled={isLoading} className="mr-btn-primary full">
            {isLoading ? 'Conectando...' : 'ENTRAR NO SISTEMA'}
          </button>
        </form>

        <div className="mr-login-shortcuts">
          <p>Credenciais de Teste Rápido:</p>
          <div className="mr-shortcuts-buttons">
            <button type="button" onClick={preencherAdmin} className="mr-btn-outline">
              Admin
            </button>
            <button type="button" onClick={preencherVendedor} className="mr-btn-outline">
              Vendedor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
