import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Palette, Check } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

const ThemeSelector = () => {
  const { theme, setTheme, backgroundColor, setBackgroundColor, themes, backgroundOptions } = useTheme();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="backdrop-blur-sm bg-white/20 hover:bg-white/30 rounded-full border border-white/20">
          <Palette className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 backdrop-blur-md bg-white/90 border-white/30" align="end">
        <Card className="border-0 shadow-none bg-transparent">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Theme Customization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Theme Colors */}
            <div>
              <h4 className="font-medium mb-3">Theme Color</h4>
              <div className="grid grid-cols-1 gap-2">
                {themes.map((themeOption) => (
                  <button
                    key={themeOption.name}
                    onClick={() => setTheme(themeOption.name)}
                    className={`flex items-center justify-between p-3 rounded-xl backdrop-blur-sm transition-all hover:bg-white/30 ${
                      theme === themeOption.name 
                        ? 'bg-white/40 border-2 border-primary/50' 
                        : 'bg-white/20 border-2 border-white/20 hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div 
                        className={`w-5 h-5 rounded-full ${themeOption.preview} ring-2 ring-white shadow-lg`}
                      />
                      <span className="font-medium text-sm">{themeOption.label}</span>
                    </div>
                    {theme === themeOption.name && (
                      <Check className="h-4 w-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>

                                    {/* Background Colors */}
            <div>
              <h4 className="font-medium mb-3">Background Style</h4>
              <div className="grid grid-cols-1 gap-2">
                {backgroundOptions.map((bgOption) => (
                  <button
                    key={bgOption.name}
                    onClick={() => setBackgroundColor(bgOption.name)}
                    className={`flex items-center justify-between p-3 rounded-xl backdrop-blur-sm transition-all hover:bg-white/30 ${
                      backgroundColor === bgOption.name 
                        ? 'bg-white/40 border-2 border-primary/50' 
                        : 'bg-white/20 border-2 border-white/20 hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div 
                        className={`w-5 h-5 rounded-full ${bgOption.preview} ring-2 ring-white shadow-lg`}
                      />
                      <span className="font-medium text-sm">{bgOption.label}</span>
                    </div>
                    {backgroundColor === bgOption.name && (
                      <Check className="h-4 w-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 text-xs text-muted-foreground">
              Theme and background styles will be applied throughout the interface
            </div>
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
};

export default ThemeSelector;