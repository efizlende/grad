import React, { ReactNode } from 'react';
interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <main className="flex-grow-1">
        <div className="container mt-4">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;