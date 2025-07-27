// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF6B00',
      light: '#FF8C42',
      dark: '#E05D00',
    },
    secondary: {
      main: '#2E86AB',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Open Sans", sans-serif',
  },
});

export default theme;