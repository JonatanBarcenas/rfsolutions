import React, { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Monitor } from 'lucide-react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  actualTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    // Cargar tema guardado o usar 'system' por defecto
    const saved = localStorage.getItem('weather-theme') as Theme;
    return saved || 'system';
  });

  const [actualTheme, setActualTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('weather-theme') as Theme;
    if (saved === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return saved === 'light' ? 'light' : 'dark';
  });

  // Actualizar tema cuando cambie la selección
  useEffect(() => {
    let newActualTheme: 'light' | 'dark';

    if (theme === 'system') {
      newActualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } else {
      newActualTheme = theme;
    }

    setActualTheme(newActualTheme);

    // Aplicar al DOM
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(newActualTheme);

    // Guardar en localStorage
    localStorage.setItem('weather-theme', theme);
  }, [theme]);

  // Escuchar cambios en la preferencia del sistema
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = () => {
      if (theme === 'system') {
        const newActualTheme = mediaQuery.matches ? 'dark' : 'light';
        setActualTheme(newActualTheme);

        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(newActualTheme);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, actualTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = "" }) => {
  const { theme, setTheme, actualTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themes = [
    {
      key: 'light' as Theme,
      label: 'Claro',
      icon: <Sun className="w-4 h-4" />,
      description: 'Tema claro'
    },
    {
      key: 'dark' as Theme,
      label: 'Oscuro',
      icon: <Moon className="w-4 h-4" />,
      description: 'Tema oscuro'
    },
    {
      key: 'system' as Theme,
      label: 'Sistema',
      icon: <Monitor className="w-4 h-4" />,
      description: 'Seguir sistema'
    }
  ];

  return (
    <div className={`relative ${className}`}>
      {/* Botón principal */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-3 bg-glass backdrop-blur-md border border-white/10 rounded-2xl hover:bg-glass-hover transition-all duration-300 group"
        title={`Tema actual: ${themes.find(t => t.key === theme)?.label}`}
      >
        <motion.div
          animate={{ rotate: actualTheme === 'dark' ? 0 : 180 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          {actualTheme === 'dark' ? (
            <Moon className="w-6 h-6 text-yellow-400" />
          ) : (
            <Sun className="w-6 h-6 text-yellow-500" />
          )}
        </motion.div>

        {/* Indicador de sistema */}
        {theme === 'system' && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-background-mid"
          />
        )}
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute top-full right-0 mt-2 w-48 bg-glass-dark backdrop-blur-xl border border-white/10 rounded-2xl shadow-glass z-50 overflow-hidden"
          >
            {themes.map((themeOption, index) => (
              <motion.button
                key={themeOption.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  setTheme(themeOption.key);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 text-left hover:bg-white/5 transition-colors duration-200 flex items-center space-x-3 ${
                  theme === themeOption.key ? 'bg-primary/10 border-l-4 border-primary' : ''
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  theme === themeOption.key
                    ? 'bg-primary/20 text-primary'
                    : 'bg-white/10 text-text-muted group-hover:text-white'
                } transition-colors duration-200`}>
                  {themeOption.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`font-medium ${
                    theme === themeOption.key ? 'text-primary' : 'text-white'
                  }`}>
                    {themeOption.label}
                  </div>
                  <div className="text-xs text-text-muted">
                    {themeOption.description}
                  </div>
                </div>
                {theme === themeOption.key && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 bg-primary rounded-full"
                  />
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay para cerrar */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ThemeProvider;