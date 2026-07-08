import { useMemo, type FC, type ReactNode } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { grey, amber } from '@mui/material/colors';
import HeroVideo from './HeroVideo';
import { AboutSection } from './UserProfile';
import { PortfolioList } from './PortfolioSection';

const baseTheme = createTheme({
  palette: {
    mode: 'light',
    primary: grey,
    secondary: amber,
    background: {
      default: '#fbfaf5', // Off-white with a touch of paper texture warmth
      paper: '#fff',
    },
    text: {
      primary: '#555555', // 洗練されたダークグレー
      secondary: '#4a4a4a', // More dark gray
    },
  },
  typography: {
    fontFamily: '"Cormorant Garamond", serif',
    h1: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
      textTransform: 'none',
      letterSpacing: '0.05em',
    },
    h2: {
      // 👇 ここを書き換えます！
      fontFamily: '"Cormorant Garamond", "Noto Serif JP", serif',
      fontWeight: 300,        // 限界まで細くして上品さを出します
      fontSize: '1.75rem',    // ほどよい存在感の大きさに
      letterSpacing: '0.06em', // 文字の間隔を少し広げて、ゆったりとした贅沢な余白感を演出します
      lineHeight: 1.4,
    },
    body1: {
      fontWeight: 300,
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontWeight: 200,
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
  },
});

// --- Components ---

// Header
const Header: FC = () => (
  <AppBar
    position="fixed"
    color="inherit"
    elevation={2}
    sx={{
      backgroundColor: '#ffffff',
      color: 'var(--text-h)',
    }}
  >
    <Toolbar
      sx={{
        justifyContent: 'flex-start',
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 1.25, md: 2 },
        width: '100%',
        maxWidth: 'lg',
        mx: 'auto',
        boxSizing: 'border-box',
      }}
    >
      <Typography sx={{ fontSize: { xs: '0.95rem', md: '1rem' } }}>
        Petit marche
      </Typography>
    </Toolbar>
  </AppBar>
);

// Footer
const Footer: FC = () => (
  <Box
    component="footer"
    sx={{
      py: 1,
      px: 2,
      mt: 'auto',
      backgroundColor: baseTheme.palette.background.paper,
      textAlign: 'center',
    }}
  >
    <Container maxWidth="lg">
      <Typography variant="body2" color="text.secondary">
        Contact: [example@example.com]
      </Typography>
    </Container>
  </Box>
);



const backgroundTextureCss = {
  backgroundColor: 'var(--bg)',
  backgroundSize: '5px 5px',
  backgroundPosition: '0 0',
};

const ResponsiveBoundary: FC<{ children: ReactNode }> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: isMobile ? 'sm' : 'lg',
        mx: 'auto',
        px: { xs: 2, sm: 3, md: 4 },
        boxSizing: 'border-box',
      }}
    >
      {children}
    </Box>
  );
};

// Appコンポーネントを丸ごと以下に差し替えます
const App: FC = () => {
  // 端末がダークモードかどうかを判定
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  // 判定に合わせてテーマを作成
  const appTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: prefersDarkMode ? 'dark' : 'light',
          background: {
            default: 'var(--bg)', // index.cssの背景色
            paper: 'var(--bg)',
          },
          text: {
            primary: 'var(--text-h)', // index.cssの見出し色
            secondary: 'var(--text)', // index.cssの本文色
          },
          divider: 'var(--border)', // index.cssの線色
        },
        typography: {
          fontFamily: '"Nunito Sans", sans-serif',
          h1: {
            fontFamily: '"Playfair Display", serif',
            fontWeight: 400,
            textTransform: 'none',
            letterSpacing: '0.05em',
          },
          h2: {
            fontWeight: 400,
            letterSpacing: '0.02em',
          },
          body1: {
            fontWeight: 300,
            fontSize: '1rem',
            lineHeight: 1.6,
          },
          body2: {
            fontWeight: 300,
            fontSize: '0.875rem',
            lineHeight: 1.5,
          },
        },
      }),
    [prefersDarkMode]
  );

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '50vh',
          ...backgroundTextureCss,
        }}
      >
        <Header />
        <Box component="main" sx={{ pt: { xs: 7, md: 8 } }}>
          <HeroVideo />
          <ResponsiveBoundary>
            <PortfolioList />
          </ResponsiveBoundary>
          <ResponsiveBoundary>
            <AboutSection />
          </ResponsiveBoundary>
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
};

export default App;