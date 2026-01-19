import './bootstrap';
import React from 'react';
import ReactDOM from 'react-dom/client';
import GameContainer from './components/GameContainer';
import '../css/app.css';

if (document.getElementById('app')) {
    const root = ReactDOM.createRoot(document.getElementById('app'));
    root.render(
        <React.StrictMode>
            <GameContainer />
        </React.StrictMode>
    );
}
