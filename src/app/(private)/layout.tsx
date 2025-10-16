import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { Card } from '@/components/ui/card';
import { userRoutes } from '@/routes';
import { ReactNode } from 'react';

const AdminLayout = ({ children }: { children: ReactNode }) => {
  const routes = userRoutes('admin');
  return (
    <div className="flex">
      <Sidebar />
      <div className="w-full">
        <header>
          <Navbar />
        </header>
        <Card>{children}</Card>
      </div>
      <Footer />
    </div>
  );
};

export default AdminLayout;
