import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  BubbleController,
  Filler,
  Legend,
  Tooltip,
} from 'chart.js';
import App from './App';
import './styles/global.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  BubbleController,
  Filler,
  Legend,
  Tooltip
);

ChartJS.defaults.font.family = "'DM Sans', sans-serif";
ChartJS.defaults.color = '#a8a39c';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
