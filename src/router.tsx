import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import RootLayout from "./layout/RootLayout";

// Lazy load all pages
const Home = lazy(() => import("./pages/Home"));
const Marketplace = lazy(() => import("./pages/Marketplace"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const BuyPoints = lazy(() => import("./pages/BuyPoints"));
const Redeem = lazy(() => import("./pages/Redeem"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Cart = lazy(() => import("./pages/Cart"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Login = lazy(() => import("./pages/Auth"));
const NotFound = lazy(() => import("./pages/NotFound"));

const LoadingFallback = () => <div className="p-8 text-center">Cargando...</div>;

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Suspense fallback={<LoadingFallback />}><Home /></Suspense>} />
        <Route path="marketplace" element={<Suspense fallback={<LoadingFallback />}><Marketplace /></Suspense>} />
        <Route path="marketplace/:id" element={<Suspense fallback={<LoadingFallback />}><ProductDetail /></Suspense>} />
        <Route path="dashboard" element={<Suspense fallback={<LoadingFallback />}><Dashboard /></Suspense>} />
        <Route path="buy-points" element={<Suspense fallback={<LoadingFallback />}><BuyPoints /></Suspense>} />
        <Route path="cart" element={<Suspense fallback={<LoadingFallback />}><Cart /></Suspense>} />
        <Route path="checkout" element={<Suspense fallback={<LoadingFallback />}><Checkout /></Suspense>} />
        <Route path="login" element={<Suspense fallback={<LoadingFallback />}><Login /></Suspense>} />
        <Route path="*" element={<Suspense fallback={<LoadingFallback />}><NotFound /></Suspense>} />
      </Route>
    </Routes>
  );
}
