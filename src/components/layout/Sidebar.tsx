import { useState } from 'react';
import { NavLink } from 'react-router';
import {
  FaChevronDown,
  FaChevronRight,
  FaStar,
  FaCaretUp,
} from 'react-icons/fa';
import { RoutesNames } from '../../globals';

export function Sidebar() {
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({
    produto: true,
    cliente: false,
    orcamento: false,
  });

  const toggleMenu = (menuKey: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey],
    }));
  };

  return (
    <aside className="mr-sidebar">
      <nav className="mr-sidebar-nav">
        {/* PRODUTO */}
        <div className="mr-nav-group">
          <button
            type="button"
            className="mr-nav-parent"
            onClick={() => toggleMenu('produto')}
          >
            <span className="mr-parent-label">
              <FaCaretUp className="mr-triangle-icon" /> PRODUTO
            </span>
            {openMenus.produto ? (
              <FaChevronDown className="mr-chevron-icon" />
            ) : (
              <FaChevronRight className="mr-chevron-icon" />
            )}
          </button>

          {openMenus.produto && (
            <div className="mr-nav-subitems">
              <NavLink
                to={RoutesNames.productsRegister}
                end
                className={({ isActive }) =>
                  `mr-nav-subitem ${isActive ? 'active' : ''}`
                }
              >
                <span className="mr-subitem-title">
                  <FaStar className="mr-star-icon" /> CADASTRAR
                </span>
                <span className="mr-subitem-arrow">&lt;</span>
              </NavLink>

              <NavLink
                to={RoutesNames.products}
                end
                className={({ isActive }) =>
                  `mr-nav-subitem ${isActive ? 'active' : ''}`
                }
              >
                <span className="mr-subitem-title">
                  <FaStar className="mr-star-icon" /> CONSULTAR
                </span>
                <span className="mr-subitem-arrow">&lt;</span>
              </NavLink>
            </div>
          )}
        </div>

        {/* ESTOQUE */}
        <div className="mr-nav-group">
          <button type="button" className="mr-nav-parent">
            <span className="mr-parent-label">
              <FaCaretUp className="mr-triangle-icon" /> ESTOQUE
            </span>
            <FaChevronRight className="mr-chevron-icon" />
          </button>
        </div>

        {/* CLIENTE */}
        <div className="mr-nav-group">
          <button
            type="button"
            className="mr-nav-parent"
            onClick={() => toggleMenu('cliente')}
          >
            <span className="mr-parent-label">
              <FaCaretUp className="mr-triangle-icon" /> CLIENTE
            </span>
            {openMenus.cliente ? (
              <FaChevronDown className="mr-chevron-icon" />
            ) : (
              <FaChevronRight className="mr-chevron-icon" />
            )}
          </button>
          {openMenus.cliente && (
            <div className="mr-nav-subitems">
              <span className="mr-nav-subitem disabled">
                <span className="mr-subitem-title">
                  <FaStar className="mr-star-icon" /> CADASTRAR
                </span>
              </span>
              <span className="mr-nav-subitem disabled">
                <span className="mr-subitem-title">
                  <FaStar className="mr-star-icon" /> CONSULTAR
                </span>
              </span>
            </div>
          )}
        </div>

        {/* ORÇAMENTO */}
        <div className="mr-nav-group">
          <button
            type="button"
            className="mr-nav-parent"
            onClick={() => toggleMenu('orcamento')}
          >
            <span className="mr-parent-label">
              <FaCaretUp className="mr-triangle-icon" /> ORÇAMENTO
            </span>
            {openMenus.orcamento ? (
              <FaChevronDown className="mr-chevron-icon" />
            ) : (
              <FaChevronRight className="mr-chevron-icon" />
            )}
          </button>
          {openMenus.orcamento && (
            <div className="mr-nav-subitems">
              <span className="mr-nav-subitem disabled">
                <span className="mr-subitem-title">
                  <FaStar className="mr-star-icon" /> CADASTRAR
                </span>
              </span>
              <span className="mr-nav-subitem disabled">
                <span className="mr-subitem-title">
                  <FaStar className="mr-star-icon" /> CONSULTAR
                </span>
              </span>
            </div>
          )}
        </div>

        {/* VENDA */}
        <div className="mr-nav-group">
          <button type="button" className="mr-nav-parent">
            <span className="mr-parent-label">
              <FaCaretUp className="mr-triangle-icon" /> VENDA
            </span>
            <FaChevronRight className="mr-chevron-icon" />
          </button>
        </div>

        {/* CONFIGURAÇÃO */}
        <div className="mr-nav-group">
          <button type="button" className="mr-nav-parent">
            <span className="mr-parent-label">
              <FaCaretUp className="mr-triangle-icon" /> CONFIGURAÇÃO
            </span>
            <FaChevronRight className="mr-chevron-icon" />
          </button>
        </div>
      </nav>
    </aside>
  );
}
