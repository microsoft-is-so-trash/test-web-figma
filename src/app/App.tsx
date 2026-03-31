import { ThemeProvider, createTheme } from '@mui/material/styles';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { CssBaseline } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2E7D32', // Dark Green
      light: '#4CAF50',
      dark: '#1B5E20',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#81C784',
      light: '#A5D6A7',
      dark: '#388E3C',
      contrastText: '#000000',
    },
    background: {
      default: '#FBFDF8', // Slightly greenish off-white (MD3 surface)
      paper: '#F0F3ED', // MD3 surface container
    },
    error: {
      main: '#BA1A1A',
    },
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '3.5625rem', fontWeight: 400, lineHeight: 1.12 },     // MD3 Display Large
    h2: { fontSize: '2.8125rem', fontWeight: 400, lineHeight: 1.15 },     // MD3 Display Medium
    h3: { fontSize: '2.25rem', fontWeight: 400, lineHeight: 1.22 },       // MD3 Display Small
    h4: { fontSize: '2rem', fontWeight: 400, lineHeight: 1.25 },          // MD3 Headline Large
    h5: { fontSize: '1.75rem', fontWeight: 400, lineHeight: 1.28 },       // MD3 Headline Medium
    h6: { fontSize: '1.5rem', fontWeight: 400, lineHeight: 1.33 },        // MD3 Headline Small
    subtitle1: { fontSize: '1.375rem', fontWeight: 500, lineHeight: 1.27 }, // MD3 Title Large
    subtitle2: { fontSize: '1rem', fontWeight: 500, lineHeight: 1.5 },    // MD3 Title Medium
    body1: { fontSize: '1rem', fontWeight: 400, lineHeight: 1.5 },        // MD3 Body Large
    body2: { fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.43 },   // MD3 Body Medium
    button: {
      textTransform: 'none', // MD3 uses standard capitalization for buttons
      fontWeight: 500,
      fontSize: '0.875rem',
      letterSpacing: '0.1px',
    },
    caption: { fontSize: '0.75rem', fontWeight: 500, lineHeight: 1.33 },  // MD3 Label Medium
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20, // Pill shaped
          padding: '10px 24px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 1px 3px 1px rgba(0, 0, 0, 0.15), 0px 1px 2px 0px rgba(0, 0, 0, 0.3)', // MD3 Elevation 1
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          borderRadius: 16, // Squircle shape in MD3
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 28, // MD3 large rounded corners
          padding: '24px',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: '#F0F3ED', // Match MD3 surface container
          height: 80, // MD3 bottom nav is taller
        },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            '& .MuiSvgIcon-root': {
              backgroundColor: '#A5D6A7', // Indicator pill background
              borderRadius: 16,
              padding: '4px 16px',
            }
          }
        },
      },
    },
  },
});

export default function App() {
  return (
    <div style={{ display: 'contents' }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </div>
  );
}