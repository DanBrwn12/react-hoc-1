import type { ThemeProps } from '../types';

interface ThemedButtonProps extends ThemeProps {
  text: string;
  onClick: () => void;
}

function ThemedButton({ theme, text, onClick }: ThemedButtonProps) {
  let buttonClass = 'button-light';

  if (theme === 'dark') {
    buttonClass = 'button-dark';
  }

  return (
    <button type="button" className={buttonClass} onClick={onClick}>
      {text}
    </button>
  );
}

export default ThemedButton;
