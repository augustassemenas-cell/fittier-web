import {createRoot} from 'react-dom/client';
import {analytics} from '@heycatch/sdk';
import App from './App.tsx';
import './index.css';

analytics.init({
  projectKey: 'hck_pk_KTFutqfbG0W36w007ISYldeROVpIxPtm',
  install: {framework: 'vite-react', frameworkVersion: '19', agent: 'claude-code'},
});

createRoot(document.getElementById('root')!).render(<App />);
