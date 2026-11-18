import { useAppDispatch, useAppSelector } from '../../store';
import { logout } from '../../store/authSlice';
import { useNavigate } from 'react-router';
import { RoutesNames } from '../../globals';

export function Header() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { usuario, autenticado } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate(RoutesNames.login);
  };

  return (
    <header className="mr-header">
      <div className="mr-header-brand">
        <div className="mr-logo-placeholder" />
        <div className="mr-header-titles">
          <h1>MR - MATERIAL DE CONSTRUÇÃO</h1>
          <p>Um jeito fácil de construir barato</p>
        </div>
      </div>

      <div className="mr-header-user">
        {autenticado && usuario ? (
          <div className="mr-user-badge">
            <span className="mr-user-name">👤 {usuario.nome}</span>
            <span className="mr-user-role">({usuario.cargo})</span>
            <button type="button" onClick={handleLogout} className="mr-btn-logout">
              Sair
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => navigate(RoutesNames.login)}
            className="mr-btn-login"
          >
            Entrar
          </button>
        )}
      </div>
    </header>
  );
}
