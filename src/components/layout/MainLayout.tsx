import { Outlet } from 'react-router';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export function MainLayout() {
  return (
    <div className="mr-app-shell">
      <Header />
      <div className="mr-body-layout">
        <Sidebar />
        <main className="mr-content-area">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
