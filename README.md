# 11 Kucing vs 1 Ikan Asin (TikTok, Remotion)

Video final (1080×1920, 30 fps, 60 detik):
- Episode 1: [`video/kucing-vs-ikan-asin.mp4`](video/kucing-vs-ikan-asin.mp4)
- Episode 2: [`video/episode2-ikan-asin-menyamar.mp4`](video/episode2-ikan-asin-menyamar.mp4)
- Episode 3: [`video/episode3-misi-penyelamatan.mp4`](video/episode3-misi-penyelamatan.mp4)

## Edit & render ulang
```bash
npm install
npx remotion studio        # preview
npm run render             # Episode 1 -> out/tiktok.mp4
npx remotion render src/index.ts Episode2 out/episode2.mp4
npx remotion render src/index.ts Episode3 out/episode3.mp4
```

- Scene: `src/scenes/Scenes.tsx`
- Subtitle + timing VO: `src/data/captions.ts`
- Cue SFX & volume: `src/data/sfx.ts`
- Episode 2: `src/ep2/` (scene, lokasi, subtitle, SFX)
- Episode 3: `src/ep3/` (scene, lokasi, subtitle, SFX)

SFX & musik: [Mixkit](https://mixkit.co) (Mixkit Free License, boleh dipakai di video termasuk komersial).
