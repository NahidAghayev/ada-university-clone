import { useState, useEffect } from 'react';

const useTheme = () => {
    // Initialize theme state from localStorage or default to 'light'
    const [theme, setTheme] = useState(() => {
        const storedTheme = localStorage.getItem('theme');
        return (storedTheme === 'dark' || storedTheme === 'light') ? storedTheme : 'light';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Function to toggle theme
    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return { theme, toggleTheme };
};

export default useTheme;
