
import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import RootLayout from "./layout/RootLayout";

const Home = lazy(() => import("./pages/Home"));
const Products = lazy(() => import("./pages/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const BuyPoints = lazy(() => import("./pages/BuyPoints"));
const Redeem = lazy(() => import("./pages/Redeem"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Cart = lazy(() => import("./pages/Cart"));


const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const NotFound = lazy(() => import("./pages/NotFound"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: (
      <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
        <NotFound />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "products/:id",
        element: (
          <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
            <ProductDetail />
          </Suspense>
        ),
      },
      {
        path: "products",
        element: (
          <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
            <Products />
          </Suspense>
        ),
      },
        {
          path: "register",
          element: (
            <Suspense fallback={<div className='p-8 text-center'>Cargando...</div>}>
              <Register />
            </Suspense>
          ),
        },
      {
        path: "buy-points",
        element: (
          <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
            <BuyPoints />
          </Suspense>
        ),
      },
      {
        path: "login",
        element: (
          <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
            <Login />
          </Suspense>
        ),
      },
      {
        path: "redeem",
        element: (
          <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
            <Redeem />
          </Suspense>
        ),
      },
      {
        path: "cart",
        element: (
          <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
            <Cart />
          </Suspense>
        ),
      },
      {
        path: "checkout",
        element: (
          <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
            <Checkout />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: (
          <Suspense fallback={<div className="p-8 text-center">Cargando...</div>}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
]);
