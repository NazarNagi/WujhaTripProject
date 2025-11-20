// src/design-system/theme.ts

export const colors = {
    // Base surfaces
    background: '#ffffff', // --background
    foreground: 'oklch(.145 0 0)', // --foreground
  
    card: '#ffffff', // --card
    cardForeground: 'oklch(.145 0 0)', // --card-foreground
  
    popover: 'oklch(1 0 0)', // --popover
    popoverForeground: 'oklch(.145 0 0)', // --popover-foreground
  
    // Brand
    primary: '#030213', // --primary
    primaryForeground: 'oklch(1 0 0)', // --primary-foreground
  
    // Secondary / muted / accent
    secondary: 'oklch(.95 .0058 264.53)', // --secondary
    secondaryForeground: '#030213', // --secondary-foreground
  
    muted: '#ececf0', // --muted
    mutedForeground: '#717182', // --muted-foreground
  
    accent: '#e9ebef', // --accent
    accentForeground: '#030213', // --accent-foreground
  
    // Status
    destructive: '#d4183d', // --destructive
    destructiveForeground: '#ffffff', // --destructive-foreground
  
    // Borders / inputs
    border: '#0000001a', // --border
    inputBackground: '#f3f3f5', // --input-background
    switchBackground: '#cbced4', // --switch-background
  
    // Charts from your CSS vars (chart-1..5)
    chart1: 'oklch(.646 .222 41.116)',
    chart2: 'oklch(.6 .118 184.704)',
    chart3: 'oklch(.398 .07 227.392)',
    chart4: 'oklch(.828 .189 84.429)',
    chart5: 'oklch(.769 .188 70.08)',
  
    // Sidebar
    sidebar: 'oklch(.985 0 0)', // --sidebar
    sidebarForeground: 'oklch(.145 0 0)',
    sidebarPrimary: '#030213',
  };
  
  export const radius = {
    md: 10, // --radius: .625rem ≈ 10px
  };
  
  export const typography = {
    fontFamilySans:
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontFamilyMono:
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  
    // You have full scale in CSS, here we just expose the main ones:
    textXs: '0.75rem',
    textSm: '0.875rem',
    textBase: '1rem',
    textLg: '1.125rem',
    textXl: '1.25rem',
    text2xl: '1.5rem',
    text3xl: '1.875rem',
    text4xl: '2.25rem',
  
    lineHeightRelaxed: 1.625,
  
    weightNormal: 400,
    weightMedium: 500,
    weightSemiBold: 600,
  };
  
  export const layout = {
    spacingUnit: 4, // --spacing: .25rem = 4px
    containerMd: 28 * 16,
    container2xl: 42 * 16,
    container3xl: 48 * 16,
    container4xl: 56 * 16,
    container7xl: 80 * 16,
  };
  
  export const theme = {
    colors,
    radius,
    typography,
    layout,
  };
  