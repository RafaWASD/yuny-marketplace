
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router.tsx";
import { GlobalProvider } from "./context/GlobalContext";
import "./styles.css";
import './index.css';
import './styles/scroll.css';
import { ToasterShim } from './utils/toast';
import './styles/colors.css';

// Start MSW in development to mock backend endpoints
if (import.meta.env.DEV) {
  // eslint-disable-next-line @typescript-eslint/no-floating-promises
  import('./mocks/browser').then(({ worker }) => worker.start());
}


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GlobalProvider>
      <BrowserRouter>
        <AppRoutes />
        <ToasterShim />
      </BrowserRouter>
    </GlobalProvider>
  </StrictMode>
);
