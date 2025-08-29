import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./layout/RootLayout";
import Home from "./pages/Home";
import Products from "./pages/ProductDetail";
import BuyPoints from "./pages/BuyPoints";
import Redeem from "./pages/Redeem";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <Products /> },
      { path: "buy-points", element: <BuyPoints /> }, 
      { path: "redeem", element: <Redeem /> }, 
      { path: "checkout", element: <Checkout /> },
    ],
  },
]);
