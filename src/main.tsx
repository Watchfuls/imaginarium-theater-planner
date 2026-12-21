import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './style.css';
import './themes.css';
import './theater.css';
import './workbench.css';
import './fineLines.css';
import {initializeTheme} from './ThemeToggle';

initializeTheme();
document.documentElement.dataset.design='workbench';
document.documentElement.dataset.layout='fine-lines';

const DesignPreview=import.meta.env.DEV&&new URL(window.location.href).searchParams.has('design')?React.lazy(()=>import('./DesignPreview')):null;

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/>{DesignPreview&&<React.Suspense fallback={null}><DesignPreview/></React.Suspense>}</React.StrictMode>);
