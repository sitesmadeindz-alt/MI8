module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep Space Foundation
        primary: {
          50: "#F8F8F9", // deep-space-50
          100: "#E8E8EA", // deep-space-100
          200: "#D1D1D5", // deep-space-200
          300: "#A8A8B0", // deep-space-300
          400: "#7F7F8B", // deep-space-400
          500: "#565666", // deep-space-500
          600: "#3D3D4A", // deep-space-600
          700: "#24242E", // deep-space-700
          800: "#171721", // deep-space-800
          900: "#0A0A0F", // deep-space-900
          DEFAULT: "#0A0A0F", // deep-space-900
        },
        
        // Secondary Colors - Technical Precision
        secondary: {
          50: "#F7F6FB", // cosmic-purple-50
          100: "#EFEDF6", // cosmic-purple-100
          200: "#DFDBED", // cosmic-purple-200
          300: "#BFB7DB", // cosmic-purple-300
          400: "#9F93C9", // cosmic-purple-400
          500: "#7F6FB7", // cosmic-purple-500
          600: "#5F4BA5", // cosmic-purple-600
          700: "#3F3393", // cosmic-purple-700
          800: "#1E1B3C", // cosmic-purple-800
          900: "#0F0E1E", // cosmic-purple-900
          DEFAULT: "#1E1B3C", // cosmic-purple-800
        },

        // Accent Colors - Creative Energy
        accent: {
          50: "#FFF0F5", // creative-pink-50
          100: "#FFE1EB", // creative-pink-100
          200: "#FFC3D7", // creative-pink-200
          300: "#FF94B8", // creative-pink-300
          400: "#FF6B9D", // creative-pink-400
          500: "#FF6B9D", // creative-pink-500
          600: "#FF4282", // creative-pink-600
          700: "#E6396F", // creative-pink-700
          800: "#CC305C", // creative-pink-800
          900: "#B32749", // creative-pink-900
          DEFAULT: "#FF6B9D", // creative-pink-500
        },

        // Background Colors
        background: "#FAFAFA", // neutral-50
        surface: "#F5F5F7", // neutral-100

        // Text Colors
        text: {
          primary: "#1A1A1A", // neutral-900
          secondary: "#6B7280", // neutral-500
        },

        // Status Colors
        success: {
          50: "#ECFDF5", // emerald-50
          100: "#D1FAE5", // emerald-100
          500: "#10B981", // emerald-500
          600: "#059669", // emerald-600
          DEFAULT: "#10B981", // emerald-500
        },

        warning: {
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          500: "#F59E0B", // amber-500
          600: "#D97706", // amber-600
          DEFAULT: "#F59E0B", // amber-500
        },

        error: {
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          500: "#EF4444", // red-500
          600: "#DC2626", // red-600
          DEFAULT: "#EF4444", // red-500
        },

        // Border Colors
        border: {
          DEFAULT: "#E5E7EB", // gray-200
          light: "#F3F4F6", // gray-100
        },
      },

      fontFamily: {
        sans: ['Source Sans 3', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },

      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
        '6xl': ['3.75rem', { lineHeight: '1.2' }],
        '7xl': ['4.5rem', { lineHeight: '1.1' }],
        '8xl': ['6rem', { lineHeight: '1.1' }],
        '9xl': ['8rem', { lineHeight: '1.1' }],
      },

      boxShadow: {
        'subtle': '0 2px 8px rgba(0, 0, 0, 0.04)',
        '3d': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'elevation': '0 10px 40px rgba(0, 0, 0, 0.1)',
      },

      borderRadius: {
        'none': '0',
        'sm': '0.125rem',
        DEFAULT: '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        'full': '9999px',
        'organic': '8px',
      },

      transitionDuration: {
        'micro': '200ms',
        'standard': '300ms',
        'content': '400ms',
      },

      transitionTimingFunction: {
        'natural': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'scale-in': 'scaleIn 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },

      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },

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