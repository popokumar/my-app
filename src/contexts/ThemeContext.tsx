import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'orange' | 'blue' | 'green';
type BackgroundColor = 'warm' | 'cool' | 'nature';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  backgroundColor: BackgroundColor;
  setBackgroundColor: (bg: BackgroundColor) => void;
  themes: Array<{
    name: Theme;
    label: string;
    primary: string;
    preview: string;
  }>;
  backgroundOptions: Array<{
    name: BackgroundColor;
    label: string;
    preview: string;
    gradient: string[];
  }>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme>('orange');
  const [backgroundColor, setBackgroundColor] = useState<BackgroundColor>('warm');

  const themes = [
    {
      name: 'orange' as Theme,
      label: 'Sunset Orange',
      primary: 'hsl(25 95% 53%)',
      preview: 'bg-orange-600'
    },
    {
      name: 'blue' as Theme,
      label: 'Ocean Blue',
      primary: 'hsl(221 83% 53%)',
      preview: 'bg-blue-600'
    },
    {
      name: 'green' as Theme,
      label: 'Forest Green',
      primary: 'hsl(142 76% 36%)',
      preview: 'bg-green-600'
    }
  ];

  const backgroundOptions = [
    {
      name: 'warm' as BackgroundColor,
      label: 'Warm',
      preview: 'bg-gradient-to-br from-orange-50 to-red-50',
      gradient: ['bg-gradient-to-br', 'from-orange-50', 'to-red-50']
    },
    {
      name: 'cool' as BackgroundColor,
      label: 'Cool',
      preview: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      gradient: ['bg-gradient-to-br', 'from-blue-50', 'to-cyan-50']
    },
    {
      name: 'nature' as BackgroundColor,
      label: 'Nature',
      preview: 'bg-gradient-to-br from-green-50 to-emerald-50',
      gradient: ['bg-gradient-to-br', 'from-green-50', 'to-emerald-50']
    }
  ];

  useEffect(() => {
    // Load theme and background from localStorage
    const storedTheme = localStorage.getItem('theme') as Theme;
    const storedBackground = localStorage.getItem('backgroundColor') as BackgroundColor;
    
    if (storedTheme && themes.some(t => t.name === storedTheme)) {
      setTheme(storedTheme);
    }
    if (storedBackground && backgroundOptions.some(bg => bg.name === storedBackground)) {
      setBackgroundColor(storedBackground);
    }
  }, []);

  useEffect(() => {
    // Apply theme to document
    localStorage.setItem('theme', theme);
    
    const root = document.documentElement;
    
    // Update CSS custom properties based on theme
    switch (theme) {
      case 'blue':
        root.style.setProperty('--primary', '221 83% 53%');
        root.style.setProperty('--primary-foreground', '210 40% 98%');
        break;
      case 'green':
        root.style.setProperty('--primary', '142 76% 36%');
        root.style.setProperty('--primary-foreground', '355.7 100% 97.3%');
        break;
      case 'orange':
        root.style.setProperty('--primary', '25 95% 53%');
        root.style.setProperty('--primary-foreground', '210 40% 98%');
        break;
      default:
        root.style.setProperty('--primary', '25 95% 53%');
        root.style.setProperty('--primary-foreground', '210 40% 98%');
        break;
    }
    
    console.log('🎨 Theme applied:', theme);
  }, [theme]);

  useEffect(() => {
    // Apply background color
    localStorage.setItem('backgroundColor', backgroundColor);
    
    const body = document.body;
    const selectedBg = backgroundOptions.find(bg => bg.name === backgroundColor);
    
    if (selectedBg) {
      // Remove all background classes individually
      backgroundOptions.forEach(bg => {
        bg.gradient.forEach(className => {
          if (body.classList.contains(className)) {
            body.classList.remove(className);
          }
        });
      });
      
      // Add new background classes individually
      selectedBg.gradient.forEach(className => {
        body.classList.add(className);
      });
    }
    
    console.log('🎨 Background applied:', backgroundColor);
  }, [backgroundColor, backgroundOptions]);

  const value: ThemeContextType = {
    theme,
    setTheme,
    backgroundColor,
    setBackgroundColor,
    themes,
    backgroundOptions
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};