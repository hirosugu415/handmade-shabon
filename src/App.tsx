import { useEffect, useMemo, useRef, useState, type FC } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  Grid,
  Stack,
  styled,
  useMediaQuery,
} from '@mui/material';
import { grey, amber } from '@mui/material/colors';
import { motion, useAnimation, type Variant, type Transition } from 'framer-motion';
import HeroVideo from './HeroVideo';

const theme = createTheme({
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
    fontFamily: '"Noto Serif JP", "Nunito Sans", sans-serif',
    h1: {
      fontFamily: '"Playfair Display", serif',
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
      color: 'var(--text-h)'
    }}>
    <Toolbar sx={{ justifyContent: 'left', py: 2 }}>
      <Typography>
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
      backgroundColor: theme.palette.background.paper,
      textAlign: 'center',
    }}
  >
    <Container>
      <Typography variant="body2" color="text.secondary">
        Contact: [example@example.com]
      </Typography>
    </Container>
  </Box>
);

// Styled Components for specific effects
const MaskedImage = styled('img')({
  width: '100%',
  height: 'auto',
  objectFit: 'cover',
  display: 'block',
  transition: 'transform 0.3s ease-out', // Smooth hover effect
  '&:hover': {
    transform: 'scale(1.02)',
  },
});

const ImageContainer = styled(Box)<{ isEven: boolean }>(({ isEven }) => ({
  position: 'relative',
  '& img': {
    [isEven ? 'maskImage' : '-webkitMaskImage']: isEven
      ? `linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)`
      : `linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)`,
    [isEven ? '-webkitMaskImage' : 'maskImage']: isEven
      ? `linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)`
      : `linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)`,
  },
}));

// Framer Motion Variants for scroll animation
const scrollVariants: { [key: string]: Variant } = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const scrollTransition: Transition = {
  duration: 1,
  ease: [0.6, 0.05, -0.01, 0.9],
};

// Intersection Observer Hook for scroll animation
const useScrollAnimation = () => {
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          controls.start('visible');
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 } // Animate when 10% of the element is visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [controls, hasAnimated]);

  return { ref, controls };
};

// Portfolio Section Component
interface PortfolioItemProps {
  item: {
    id: number;
    title: string;
    imageUrl: string;
    description: string;
  };
  index: number;
}

const PortfolioSection: FC<PortfolioItemProps> = ({ item, index }) => {
  const isEven = index % 2 === 0;
  const { ref, controls } = useScrollAnimation();

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={scrollVariants}
      transition={scrollTransition}
      style={{
        minHeight: '45vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container>
        <Grid container spacing={8} sx={{ alignItems: 'center' }} direction={isEven ? 'row' : 'row-reverse'}>
          <Grid size={{ xs: 12, md: 7 }}>
            <ImageContainer isEven={isEven}>
              <MaskedImage src={item.imageUrl} alt={item.title} />
            </ImageContainer>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={2} sx={{ pl: isEven ? 4 : 0, pr: isEven ? 0 : 4, textAlign: 'left' }}>
              <Typography variant="h4" component="h2" sx={{ textAlign: isEven ? 'left' : 'right' }}>
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6, textAlign: isEven ? 'left' : 'right' }}>
                {item.description}
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </motion.div>
  );
};

// Portfolio List Component
const portfolioItems = [
  {
    id: 1,
    title: 'デニムのリメイクバッグ',
    imageUrl: '/img/S__13787184_0.jpg',
    description: '使い込まれたデニムをリメイクした、温かみのあるバッグ。特徴的なタグとリボンの要素をトリミングで表現。',
  },
  {
    id: 2,
    title: 'ブックカバーA',
    imageUrl: '/img/S__13787200_0.jpg',
    description: 'ちいかわのパッチワークが愛らしいブックカバー。タグの部分をトリミングで際立たせて。',
  },
  {
    id: 3,
    title: 'ブックカバーB',
    imageUrl: '/img/S__13787184_0.jpg',
    description: '同じくちいかわのトートバッグをモチーフにした、遊び心のあるブックカバー。',
  },
  {
    id: 4,
    title: 'ブックカバーC',
    imageUrl: '/img/S__13787202_0.jpg',
    description: 'うさぎの総柄が楽しいトートバッグ。ブックカバーとして、日常に彩りを。',
  },
  {
    id: 5,
    title: 'シンプルな手作り服',
    imageUrl: '/img/S__13787198_0.jpg',
    description: 'セーラーカラーのブラウス。シンプルながら、細部にまでこだわった手作りの一着。',
  },
  {
    id: 6,
    title: 'フェルトのケーキ',
    imageUrl: '/img/S__13787207_0.jpg',
    description: 'キウイが特徴的なフェルトのケーキ。他のケーキもトリミングで曖昧に溶け込ませた、夢のような一皿。',
  },
];

const PortfolioList: FC = () => (
  <Box component="section" sx={{ py: 0 }}>
    {portfolioItems.map((item, index) => (
      <PortfolioSection key={item.id} item={item} index={index} />
    ))}
  </Box>
);

const backgroundTextureCss = {
  backgroundColor: 'var(--bg)',
  backgroundSize: '5px 5px',
  backgroundPosition: '0 0',
};

// Appコンポーネントを丸ごと以下に差し替えます
const App: FC = () => {
  // 端末がダークモードかどうかを判定
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

  // 判定に合わせてテーマを作成
  const theme = useMemo(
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
    <ThemeProvider theme={theme}>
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
        <Box>
          <HeroVideo />
          <PortfolioList />
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
};

export default App;