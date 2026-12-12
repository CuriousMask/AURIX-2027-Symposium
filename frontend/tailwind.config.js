/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      // ─── AURIX Brand Colors ──────────────────────────────────────────
      colors: {
        obsidian:  '#0E0720',
        violet:    '#FF2E88',
        'electric-blue': '#00E5CC',
        cyan:      '#00E5CC',
        ice:       '#FFF7FB',
        graphite:  '#1A1030',

        // Supporting shades
        'violet-dark':  '#C91F69',
        'violet-light': '#FF69A8',
        'blue-dark':    '#00A99B',
        'blue-light':   '#44F2DD',
        'cyan-dark':    '#00A99B',
        'cyan-light':   '#44F2DD',

        // Non-Technical universe
        magenta:   '#FF2E88',
        coral:     '#FFD60A',
        'warm-purple': '#241640',
        'coral-light': '#FFE66B',

        // Neutrals
        'dark-900': '#040608',
        'dark-800': '#080B16',
        'dark-700': '#0D1121',
        'dark-600': '#141828',
        'dark-500': '#1C2235',
        'dark-400': '#252A3B',
        'dark-300': '#2F3650',
        'dark-200': '#404870',
        'dark-100': '#5B658F',
      },

      // ─── Typography ──────────────────────────────────────────────────
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body:    ['"Inter"', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
        '10xl': ['10rem', { lineHeight: '1' }],
        '12xl': ['12rem', { lineHeight: '1' }],
      },

      letterSpacing: {
        'tightest': '-0.05em',
        'widest':   '0.3em',
        'ultra':    '0.5em',
      },

      // ─── Spacing ─────────────────────────────────────────────────────
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '100': '25rem',
        '120': '30rem',
      },

      // ─── Animations ──────────────────────────────────────────────────
      keyframes: {
        'portal-pulse': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%':       { opacity: '1',   transform: 'scale(1.05)' },
        },
        'portal-rotate': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(22, 119, 255, 0.3)' },
          '50%':       { boxShadow: '0 0 60px rgba(22, 119, 255, 0.8)' },
        },
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'glitch': {
          '0%, 100%': { clip: 'rect(0, 9999px, 2px, 0)', transform: 'skew(0.5deg)' },
          '25%':       { clip: 'rect(0, 9999px, 60px, 0)', transform: 'skew(-0.3deg)' },
          '50%':       { clip: 'rect(0, 9999px, 30px, 0)', transform: 'skew(0.1deg)' },
          '75%':       { clip: 'rect(0, 9999px, 90px, 0)', transform: 'skew(-0.5deg)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-15px)' },
        },
        'morph': {
          '0%':   { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%':  { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
          '100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
        },
        'scan-line': {
          '0%':   { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '0% 100%' },
        },
      },

      animation: {
        'portal-pulse':  'portal-pulse 4s ease-in-out infinite',
        'portal-rotate': 'portal-rotate 20s linear infinite',
        'portal-rotate-reverse': 'portal-rotate 15s linear infinite reverse',
        'glow-pulse':    'glow-pulse 2s ease-in-out infinite',
        'fade-up':       'fade-up 0.6s ease-out forwards',
        'fade-in':       'fade-in 0.4s ease-out forwards',
        'glitch':        'glitch 0.3s linear infinite',
        'float':         'float 6s ease-in-out infinite',
        'morph':         'morph 8s ease-in-out infinite',
        'scan-line':     'scan-line 4s linear infinite',
      },

      // ─── Backgrounds ─────────────────────────────────────────────────
      backgroundImage: {
        'grid-technical': `
          linear-gradient(rgba(22,119,255,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(22,119,255,0.08) 1px, transparent 1px)
        `,
        'radial-portal': 'radial-gradient(ellipse at center, rgba(84,43,206,0.4) 0%, transparent 70%)',
        'radial-cyan':   'radial-gradient(ellipse at center, rgba(32,227,210,0.15) 0%, transparent 60%)',
        'hero-vignette': 'radial-gradient(ellipse at center, transparent 40%, rgba(8,11,22,0.9) 100%)',
      },

      backgroundSize: {
        'grid': '60px 60px',
      },

      // ─── Shadows & Glows ─────────────────────────────────────────────
      boxShadow: {
        'glow-blue':   '0 0 30px rgba(22,119,255,0.4), 0 0 60px rgba(22,119,255,0.2)',
        'glow-violet': '0 0 30px rgba(84,43,206,0.5), 0 0 60px rgba(84,43,206,0.2)',
        'glow-cyan':   '0 0 30px rgba(32,227,210,0.4), 0 0 60px rgba(32,227,210,0.15)',
        'glow-magenta':'0 0 30px rgba(224,57,155,0.4), 0 0 60px rgba(224,57,155,0.2)',
        'inner-glow':  'inset 0 0 40px rgba(22,119,255,0.1)',
        'card':        '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover':  '0 8px 48px rgba(0,0,0,0.6)',
      },

      // ─── Borders ─────────────────────────────────────────────────────
      borderColor: {
        'glass': 'rgba(255,255,255,0.08)',
        'glass-strong': 'rgba(255,255,255,0.15)',
        'blue-glow': 'rgba(22,119,255,0.4)',
        'cyan-glow': 'rgba(32,227,210,0.4)',
        'violet-glow': 'rgba(84,43,206,0.4)',
      },

      // ─── Backdrop Blur ───────────────────────────────────────────────
      backdropBlur: {
        xs: '2px',
      },

      // ─── Z-Index ─────────────────────────────────────────────────────
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [],
}
