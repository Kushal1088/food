import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { FloatingActions } from './components/FloatingActions';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';

const MenuPage = lazy(() => import('./pages/MenuPage'));

export function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center font-heading font-bold text-xl text-chilli">
              Menu khul raha hai...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
          </Routes>
        </Suspense>
        <CartDrawer />
        <FloatingActions />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
