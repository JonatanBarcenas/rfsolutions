import React from 'react';
import { useTheme } from './ThemeToggle';

const ThemeTest: React.FC = () => {
  const { theme, actualTheme } = useTheme();

  return (
    <div style={{
      position: 'fixed',
      top: '100px',
      right: '20px',
      background: 'var(--glass-bg)',
      backdropFilter: 'blur(12px)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      padding: '12px',
      fontSize: '12px',
      zIndex: 9999,
      color: 'var(--text-primary)'
    }}>
      <div>Theme: {theme}</div>
      <div>Actual: {actualTheme}</div>
      <div>HTML Class: {document.documentElement.className}</div>
      <div style={{ marginTop: '8px', fontSize: '10px', color: 'var(--text-muted)' }}>
        CSS Vars:<br/>
        --bg-start: {getComputedStyle(document.documentElement).getPropertyValue('--bg-start')}<br/>
        --text-primary: {getComputedStyle(document.documentElement).getPropertyValue('--text-primary')}
      </div>
    </div>
  );
};

export default ThemeTest;