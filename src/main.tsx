import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import GnmFitLab from './GnmFitLab';
import './styles.css';

const showGnmLab = new URLSearchParams(window.location.search).get('gnm-lab') === '1';
const Entry = showGnmLab ? GnmFitLab : App;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Entry />
  </React.StrictMode>
);
