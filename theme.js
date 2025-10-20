import { extendTheme } from '@chakra-ui/react';
import 'typeface-roboto';

const config = {
  initialColorMode: 'light',
  useSystemColorMode: false
};

const PURPLE_PRIMARY = "#6C4EF5";
const PURPLE_DARK = "#4C2FD1";

const theme = extendTheme({
  components: {
    Button: {
      baseStyle: {
        borderRadius: 'lg',
        fontWeight: 600
      },
      variants: {
        'btnDallas': {
          bg: `linear-gradient(135deg, ${PURPLE_PRIMARY} 0%, ${PURPLE_DARK} 100%)`,
          _hover: {
            background: `linear-gradient(135deg, ${PURPLE_PRIMARY} 0%, ${PURPLE_DARK} 100%)`,
            opacity: 0.9
          }
        }
      }
    },
    Th: {
      baseStyle: {
        fontWeight: '400'
      }
    }
  },
  config,
  fonts: {
    body: 'Roboto, sans-serif'
  },
  styles: {
    global: () => ({
      body: {
        bg: "#F7F6FF",
        color: "#1F1F1F"
      },
    }),
  },
  colors: {
    primary: PURPLE_PRIMARY,
    secondary: PURPLE_DARK,
    neutral: {
      50: "#F7F6FF",
      100: "#ECECFA",
      200: "#DCD9F4",
      300: "#C1BDED",
      400: "#A29FE0",
      500: "#807CCA",
      600: "#615EAA",
      700: "#4B498B",
      800: "#2F2D52",
      900: "#1F1A33"
    }
  }
});

export default theme;
