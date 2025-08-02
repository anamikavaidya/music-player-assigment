import React, { useState, useEffect } from 'react';
import { ThemeProvider, createGlobalStyle } from 'styled-components';
import Navbar from './components/Navbar';
import MusicPlayer from './components/MusicPlayer';

const lightTheme = {
    body: '#f1f1f1',
    text: '#121620',
    bgCard: '#fff',
    controlBg: '#e0e0e0',
    controlFg: '#000',
};

const darkTheme = {
    body: '#121620',
    text: '#f1f1f1',
    bgCard: '#1f1f1f',
    controlBg: '#333',
    controlFg: '#fff',
};

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: sans-serif;
    background: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
    transition: background 0.3s ease, color 0.3s ease;
  }
`;

function App() {
    console.log('render')
    const [themeName, setThemeName] = useState(
        () => localStorage.getItem('player-theme') || 'light'
    );
    const isDark = themeName === 'dark';
    const toggleTheme = () => {
        setThemeName(isDark ? 'light' : 'dark');
    };
    useEffect(() => {
        localStorage.setItem('player-theme', themeName);
    }, [themeName]);

    return (
        <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
            <GlobalStyle />
            <Navbar themeName={themeName} onToggleTheme={toggleTheme} />
            <MusicPlayer />
        </ThemeProvider>
    );
}

export default App;
