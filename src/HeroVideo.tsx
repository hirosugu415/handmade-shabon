import { Box} from "@mui/material";
import { motion } from "framer-motion";
import type { JSX } from "react";

// 画面いっぱいに動画を表示し、白くかすませるコンポーネント
export default function HeroVideo(): JSX.Element {
  return (
    <Box
    component={motion.div}
      initial={{ opacity: 0 }} // 最初は完全に透明（見えない状態）
      animate={{ opacity: 1 }} // 最終的に不透明度1（はっきり見える状態）になる
      transition={{ duration: 1.5, ease: 'easeOut' }} // 1.5秒かけてゆっくり変化させる
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: '80vh', md: '100vh' }, // 画面の高さ100%分（画面まるまる）使う設定
        overflow: 'hidden', // 枠からはみ出た動画を切り取る
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
        maskImage: 'linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
        mb: { xs: 6, md: 10 },
      }}
    >
      {/* 1. 背景の動画部分 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover', // 動画の縦横比を崩さずに、隙間なく全画面を覆うための設定
          zIndex: 0,
        }}
      >
        {/* publicフォルダに置いた動画の名前を指定します */}
        <source src={`${import.meta.env.BASE_URL}video/shabon-video.mp4`} type="video/mp4" />
      </video>

      {/* 2. 動画を「やや白くする」ための半透明のカバー（オーバーレイ） */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(255, 255, 255, 0.7)', // 白（255,255,255）を40%の濃さで重ねる
          zIndex: 1, // 動画（0）より手前に配置
        }}
      />

      {/* 3. 動画の上に文字などを乗せたい場合はここに書きます（今回は空でもOK） */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2, // 白いカバー（1）よりさらに手前に配置
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
          {/* <Typography variant="h1" color="text.primary">Welcome to Petit marche</Typography>  */}
       <Box
          component="img"
          src={`${import.meta.env.BASE_URL}img/hero.png`} // publicフォルダにロゴファイルを置いてください
          alt="Shabon Petit marché Logo"
          sx={{
            width: { xs: '92%', sm: '80%' }, // ロゴの横幅を調整（お好みに合わせて変更してください）
            maxWidth: '700px', // ロゴが大きくなりすぎないように制限
            height: 'auto',
          }}
        />
      </Box>
    </Box>
  );
};