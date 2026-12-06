import { useState } from 'react';
import type { ThemeType } from './types';
import ThemedButton from './components/ThemedButton';
import { withTheme } from './hoc/withTheme';
import './App.css';

const ThemeButton = withTheme(ThemedButton);

function App() {
  const [theme, setTheme] = useState<ThemeType>('light');

  function changeTheme() {
    if (theme === 'light') {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  }

  return (
    <div className={`page ${theme}`}>
      <h1>Переключение темы</h1>

      <p>Текущая тема: {theme}</p>

      <ThemeButton theme={theme} text="Сменить тему" onClick={changeTheme} />
    </div>
  );
}

export default App;
