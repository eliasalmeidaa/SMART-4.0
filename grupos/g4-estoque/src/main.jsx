// Modo independente (npm run dev): a tela roda sozinha em http://localhost:8083,
// sem o App Shell. Aqui importamos o theme.css do professor, que no App Shell já vem carregado.
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './estilos/theme.css';
import './estilos/estoque.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
