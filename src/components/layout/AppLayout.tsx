import { ReactNode } from 'react';
import Header from '../ui/Header';
import './AppLayout.css';

type AppLayoutProps = {
  children: ReactNode;
};

function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-shell">
      <Header />
      <main>{children}</main>
    </div>
  );
}

export default AppLayout;
