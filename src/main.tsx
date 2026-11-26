import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { UI } from './api/config';
document.title = UI.title;
createRoot(document.getElementById('root')!).render(<App/>);
