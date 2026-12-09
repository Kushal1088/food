import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { FloatingActions } from './components/FloatingActions';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';

const MenuPage = lazy(() => import('./pages/MenuPage'));
const ForOwnersPage = lazy(() => import('./pages/ForOwnersPage'));

// Restaurant cart/WhatsApp buttons sirf restaurant pages pe dikhne chahiye
function RestaurantOverlays() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/for-owners')) return null;
  return (
    <>
      <CartDrawer />
      <FloatingActions />
    </>
  );
}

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
            <Route path="/for-owners" element={<ForOwnersPage />} />
          </Routes>
        </Suspense>
        <RestaurantOverlays />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
