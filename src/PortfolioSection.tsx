import { Box, Container, Grid, Stack, styled, Typography, useMediaQuery, useTheme } from "@mui/material";
import { motion, useAnimation, type Transition, type Variant } from "framer-motion";
import { useEffect, useRef, useState, type FC } from "react";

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


export const PortfolioSection: FC<PortfolioItemProps> = ({ item, index }) => {
  const isEven = index % 2 === 0;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { ref, controls } = useScrollAnimation();
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');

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
        paddingTop: isMobile ? '2rem' : '3rem',
        paddingBottom: isMobile ? '2rem' : '3rem',
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 4, md: 8 }}
          sx={{
            alignItems: 'center',
            flexDirection: { xs: 'column', md: isEven ? 'row' : 'row-reverse' },
          }}
        >
          <Grid size={{ xs: 12, md: 7 }}>
            <ImageContainer isEven={isEven} isMobile={isMobile}>
              <MaskedImage src={item.imageUrl} alt={item.title} />
            </ImageContainer>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }} sx={{ position: 'relative' }}>
            {/* アイデア1：背景にうっすら浮かぶ巨大な数字（透かし） */}
            <Typography
              variant="h1"
              sx={{
                position: 'absolute',
                top: '-40px',
                [isEven ? 'left' : 'right']: 0,
                fontSize: '12rem',
                color: 'var(--text)',
                opacity: prefersDarkMode ? 0.15 : 0.05, // 限界まで薄くして、あくまで「気配」にする
                fontFamily: '"Cormorant Garamond", serif',
                zIndex: 0, // 文字の後ろに隠す
                pointerEvents: 'none', // マウスで選択できないようにする
              }}
            >
              0{item.id}
            </Typography>

            {/* アイデア2：縦線とサブタイトルを追加したテキストエリア */}
            <Stack 
              spacing={2} 
              sx={{ 
                pl: isEven ? 4 : 0, 
                pr: isEven ? 0 : 4, 
                textAlign: isEven ? 'left' : 'right',
                // 👇 左右のどちらかに細い縦線を引いて、要素を引き締める
                borderLeft: isEven ? prefersDarkMode ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.1)' : 'none',
                borderRight: !isEven ? prefersDarkMode ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.1)' : 'none',
              }}
            >
              
              {/* アクセントになる小さな英語のサブタイトル */}
              <Typography 
                variant="body2" 
                sx={{ 
                  fontFamily: '"Cormorant Garamond", serif', 
                  fontStyle: 'italic',
                  letterSpacing: '0.1em',
                  color: 'var(--text)',
                  opacity: 0.7,
                  mb: -1 // 下のメインタイトルとの隙間を少し詰める
                }}
              >
                - Collection 0{item.id}
              </Typography>

              {/* メインタイトル */}
              <Typography 
                variant="h2" 
                component="h2" 
                sx={{ 
                  fontFamily: '"Cormorant Garamond", "Noto Serif JP", serif',
                  fontWeight: 300,
                  fontSize: '1.75rem',    
                  letterSpacing: '0.06em',
                }}
              >
                {item.title}
              </Typography>

              {/* 説明文 */}
              <Typography 
                variant="body2" 
                sx={{ 
                  fontFamily: '"Noto Serif JP", sans-serif',
                  fontWeight: 200,        
                  fontSize: '0.88rem',
                  lineHeight: 1.8,
                  letterSpacing: '0.05em',
                  color: 'var(--text)'
                }}
              >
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
    imageUrl: `${import.meta.env.BASE_URL}img/S__13787184_0.jpg`,
    description: '使い込まれたデニムをリメイクした、温かみのあるバッグ。特徴的なタグとリボンの要素をトリミングで表現。',
  },
  {
    id: 2,
    title: 'ブックカバーA',
    imageUrl: `${import.meta.env.BASE_URL}img/S__13787200_0.jpg`,
    description: 'ちいかわのパッチワークが愛らしいブックカバー。タグの部分をトリミングで際立たせて。',
  },
  {
    id: 3,
    title: 'ブックカバーB',
    imageUrl: `${import.meta.env.BASE_URL}img/S__13787188_0.jpg`,
    description: '同じくちいかわのトートバッグをモチーフにした、遊び心のあるブックカバー。',
  },
  {
    id: 4,
    title: 'ブックカバーC',
    imageUrl: `${import.meta.env.BASE_URL}img/S__13787202_0.jpg`,
    description: 'うさぎの総柄が楽しいトートバッグ。ブックカバーとして、日常に彩りを。',
  },
  {
    id: 5,
    title: 'シンプルな手作り服',
    imageUrl: `${import.meta.env.BASE_URL}img/S__13787198_0.jpg`,
    description: 'セーラーカラーのブラウス。シンプルながら、細部にまでこだわった手作りの一着。',
  },
  {
    id: 6,
    title: 'フェルトのケーキ',
    imageUrl: `${import.meta.env.BASE_URL}img/S__13787207_0.jpg`,
    description: 'キウイが特徴的なフェルトのケーキ。他のケーキもトリミングで曖昧に溶け込ませた、夢のような一皿。',
  },
  {
    id: 7,
    title: '花柄ギャザーフリルバッグ',
    imageUrl: `${import.meta.env.BASE_URL}img/furiru.jpg`,
    description: '小花柄の生地をたっぷり使用し、ふんわりとしたギャザーを寄せて仕立てた、ミニバッグです♡持ち手にもギャザーをたっぷり入れ、くしゅくしゅとしたフリルのようなデザインに仕上げました𓍯淡い花柄とホワイト系の色合いで、ガーリーにもナチュラルにも合わせやすいデザインです໒꒱· ﾟちょっとしたお出かけや、コーディネートのアクセントにも◎荷物を入れると、ころんとした丸みのあるシルエットになるのもポイントです♡',
  },
];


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

const ImageContainer = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isEven' && prop !== 'isMobile',
})<{ isEven: boolean; isMobile: boolean }>(({ isEven, isMobile }) => ({
  position: 'relative',
  '& img': {
    maskImage: isMobile
      ? 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0) 100%)'
      : isEven
        ? 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)'
        : 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
    WebkitMaskImage: isMobile
      ? 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0) 100%)'
      : isEven
        ? 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)'
        : 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
  },
}));

// Framer Motion Variants for scroll animation
const scrollVariants: { [key: string]: Variant } = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};


export const PortfolioList: FC = () => (
  <Box component="section" sx={{ py: 0 }}>
    {portfolioItems.map((item, index) => (
      <PortfolioSection key={item.id} item={item} index={index} />
    ))}
  </Box>
);