import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import './index.css';
import Routers from "./routes";
import "bootstrap-icons/font/bootstrap-icons.css";
import "react-confirm-alert/src/react-confirm-alert.css";
import "rsuite/dist/rsuite.min.css";
import { LanguageProvider } from "./shared/language";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <LanguageProvider>
        <Routers />
      </LanguageProvider>
    </Router>
  </React.StrictMode>
);
