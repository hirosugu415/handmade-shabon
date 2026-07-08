import { type FC } from 'react';
import { Box, Container, Grid, Typography, Stack, styled } from '@mui/material';
import { motion, type Variants } from 'framer-motion';

// プロフィール用の画像を背景に溶け込ませるスタイリング（右側を透過）
const ProfileImageContainer = styled(Box)(() => ({
  position: 'relative',
  '& img': {
    width: '100%',
    height: '450px', // 縦長の雑誌の切り抜きのような比率に固定
    objectFit: 'cover', // 画像を勝手に引き伸ばさず、綺麗に中央でトリミングします
    display: 'block',
    // 右側（テキストがある方）に向かってフワッと消えるマスク
    WebkitMaskImage: 'linear-gradient(to right, black 0%, black 60%, transparent 100%)',
    maskImage: 'linear-gradient(to right, black 0%, black 60%, transparent 100%)',
    '@media (max-width: 600px)': {
      height: '320px',
      WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
      maskImage: 'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
    },
  },
}));

// スクロールアニメーションの設定（作品一覧と同じものを使用）
const aboutVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: 'easeOut' } },
};

export const AboutSection: FC = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }} // 画面に20%入ったらアニメーション開始
      variants={aboutVariants}
      style={{
        paddingTop: 'clamp(3rem, 8vw, 7rem)', // 前後の作品としっかり余白を取る
        paddingBottom: 'clamp(3rem, 8vw, 7rem)',
        borderTop: '1px solid var(--border)', // うっすら区切り線
        marginTop: 'clamp(2rem, 5vw, 4rem)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'center' }}>
          {/* 左側：作者の雰囲気写真（アトリエの風景や、手元の写真など） */}
          <Grid size={{ xs: 12, md: 6 }}>
            <ProfileImageContainer>
              <img 
                src={`${import.meta.env.BASE_URL}img/me.jpg`} // publicフォルダにお好きなプロフィール用・アトリエ用の画像を置いてください
                alt="Creator Profile" 
              />
            </ProfileImageContainer>
          </Grid>

          {/* 右側：シンプルな自己紹介テキスト */}
          <Grid size={{ xs: 12, md: 6 }} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Stack spacing={3} sx={{ pl: { md: 4 }, alignItems: { xs: 'center', md: 'flex-start' } }}>
              {/* 小さなアクセントタイトル */}
              <Typography 
                variant="body2" 
                sx={{ 
                  fontFamily: '"Cormorant Garamond", serif', 
                  fontStyle: 'italic',
                  letterSpacing: '0.15em',
                  color: 'var(--text)' 
                }}
              >
                - About the Creator
              </Typography>

              {/* 活動名 */}
              <Typography 
                variant="h2" 
                component="h3"
                sx={{ 
                  fontFamily: '"Cormorant Garamond", "Noto Serif JP", serif',
                  fontWeight: 300,
                  fontSize: '2rem',
                  letterSpacing: '0.05em'
                }}
              >
                Shabon 
              </Typography>

              {/* 3〜4行程度のエッセイ風自己紹介文 */}
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'var(--text)', 
                  lineHeight: 1.8,
                  letterSpacing: '0.05em',
                  fontSize: '0.88rem'
                }}
              >
                日々の暮らしに、ちいさな彩りと遊び心を。<br />
                手仕事ならではの温もりを大切にしながら、ひとつひとつ針を進めています。<br />
                手にした瞬間に、どこかホッとするようなモノづくりを目指しています。
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </motion.section>
  );
};