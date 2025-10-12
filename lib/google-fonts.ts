/**
 * Popular Google Fonts list
 * Organized by category for better UX
 */

export const GOOGLE_FONTS = [
  // Sans Serif - Modern & Clean
  'Inter',
  'Roboto',
  'Open Sans',
  'Lato',
  'Montserrat',
  'Poppins',
  'Raleway',
  'Nunito',
  'Work Sans',
  'Manrope',
  'DM Sans',
  'Outfit',
  'Plus Jakarta Sans',
  'Space Grotesk',
  'Urbanist',
  'Lexend',
  'Red Hat Display',
  'Figtree',
  'Onest',
  'Quicksand',
  'Varela Round',
  'Rubik',
  'Source Sans 3',
  'Noto Sans',
  'Ubuntu',
  'PT Sans',
  'Mulish',
  'Karla',
  'Barlow',
  'Josefin Sans',

  // Serif - Classic & Elegant
  'Playfair Display',
  'Merriweather',
  'Lora',
  'Crimson Text',
  'Libre Baskerville',
  'EB Garamond',
  'Cormorant Garamond',
  'Bitter',
  'Spectral',
  'Cardo',
  'Source Serif 4',
  'Alegreya',
  'Vollkorn',
  'PT Serif',
  'Neuton',
  'Unna',

  // Display - Bold & Unique
  'Bebas Neue',
  'Righteous',
  'Archivo Black',
  'Oswald',
  'Anton',
  'Alfa Slab One',
  'Pacifico',
  'Lobster',
  'Permanent Marker',
  'Bangers',
  'Monoton',
  'Fredoka',
  'Comfortaa',
  'Fugaz One',

  // Monospace - Code & Tech
  'Roboto Mono',
  'Source Code Pro',
  'JetBrains Mono',
  'Fira Code',
  'IBM Plex Mono',
  'Space Mono',
  'Courier Prime',
  'Inconsolata',
  'PT Mono',

  // Handwriting - Personal Touch
  'Dancing Script',
  'Caveat',
  'Kalam',
  'Satisfy',
  'Indie Flower',
  'Shadows Into Light',
  'Amatic SC',
  'Patrick Hand',
  'Reenie Beanie',
  'Gloria Hallelujah',
].sort();

export const FONT_CATEGORIES = {
  'Sans Serif': [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
    'Raleway', 'Nunito', 'Work Sans', 'Manrope', 'DM Sans', 'Outfit',
    'Plus Jakarta Sans', 'Space Grotesk', 'Urbanist', 'Lexend',
    'Red Hat Display', 'Figtree', 'Onest', 'Quicksand', 'Varela Round',
    'Rubik', 'Source Sans 3', 'Noto Sans', 'Ubuntu', 'PT Sans',
    'Mulish', 'Karla', 'Barlow', 'Josefin Sans'
  ],
  'Serif': [
    'Playfair Display', 'Merriweather', 'Lora', 'Crimson Text',
    'Libre Baskerville', 'EB Garamond', 'Cormorant Garamond', 'Bitter',
    'Spectral', 'Cardo', 'Source Serif 4', 'Alegreya', 'Vollkorn',
    'PT Serif', 'Neuton', 'Unna'
  ],
  'Display': [
    'Bebas Neue', 'Righteous', 'Archivo Black', 'Oswald', 'Anton',
    'Alfa Slab One', 'Pacifico', 'Lobster', 'Permanent Marker',
    'Bangers', 'Monoton', 'Fredoka', 'Comfortaa', 'Fugaz One'
  ],
  'Monospace': [
    'Roboto Mono', 'Source Code Pro', 'JetBrains Mono', 'Fira Code',
    'IBM Plex Mono', 'Space Mono', 'Courier Prime', 'Inconsolata', 'PT Mono'
  ],
  'Handwriting': [
    'Dancing Script', 'Caveat', 'Kalam', 'Satisfy', 'Indie Flower',
    'Shadows Into Light', 'Amatic SC', 'Patrick Hand', 'Reenie Beanie',
    'Gloria Hallelujah'
  ]
};

/**
 * Get Google Fonts CSS import URL for selected fonts
 */
export function getGoogleFontsUrl(fonts: string[]): string {
  const uniqueFonts = [...new Set(fonts)];
  const fontFamilies = uniqueFonts.map(font =>
    font.replace(/\s+/g, '+') + ':wght@300;400;500;600;700'
  ).join('&family=');

  return `https://fonts.googleapis.com/css2?family=${fontFamilies}&display=swap`;
}
