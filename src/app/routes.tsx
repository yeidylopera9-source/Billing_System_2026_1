import { createBrowserRouter, Outlet } from 'react-router';
import { Home } from './pages/Home';
import { Register } from './pages/Register';
import { Menu } from './pages/Menu';
import { MerColanta } from './pages/MerColanta';
import { Cart } from './pages/Cart';
import { Admin } from './pages/Admin';
import { Navbar } from './components/Navbar';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'sonner';

const RootLayout = () => (
  <CartProvider>
    <Toaster position="top-right" richColors theme="dark" />
    <Outlet />
  </CartProvider>
);

const AppLayout = () => (
  <div className="min-h-screen" style={{ background: '#030b1a', color: 'white' }}>
    <Navbar />
    <main className="container mx-auto px-4 py-8">
      <Outlet />
    </main>
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      {
        Component: AppLayout,
        children: [
          { path: 'register', Component: Register },
          { path: 'menu', Component: Menu },
          { path: 'mercolanta', Component: MerColanta },
          { path: 'cart', Component: Cart },
          { path: 'admin', Component: Admin },
        ],
      },
    ],
  },
]);
