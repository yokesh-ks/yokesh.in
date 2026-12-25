# Veezha Veera: personal recreation

Reference: https://youtu.be/-ZnYdmreOrk (3:58, 24 fps). Built with HyperFrames. Output is 1080x1080 (1:1).

## Folders

- `assets/me/`: own photos and cut-outs
- `assets/template/`: footage from the EffectCraft template (maker: @Aadii.Yeahh)
- `work/`: source files
- `out/`: renders

## Plan

1. Test frame for the look (`work/test-frame.html`, `out/test-frame.png`).
2. The 14-second "Othaikku … Kaathirukkom" section, with lyric timing.
3. The rest of the song, section by section.

## Photos still wanted

Plain background, good light, dark shirt, phone held level.

1. Front, head to waist
2. Side profile, head to waist
3. Full body, standing
4. Full body, both arms stretched out
5. Leaning forward, looking down
6. From behind

## Chorus (58.08 s to 70.17 s of the reference)

`index.html` is generated, so edit `work/build.mjs`, then:

```bash
node work/build.mjs chorus
```

```bash
node ~/.claude/skills/hyperframes/scripts/plugin-cli.mjs render --fps 24 --quality high -o out/chorus-square.mp4
```

For the hook (72.75 s to 79.75 s), run `node work/build.mjs hook` and render to `out/hook-square.mp4`. For the Instagram Reel (1080x1920), run `node work/build.mjs hook portrait` and render to `out/hook-reel.mp4`.

Black silhouettes mark the shots waiting for full-body photos. The source video is in `reference/`.

## Cut out a new photo

```bash
swift work/cutout.swift assets/me/NAME.jpg assets/me/NAME-cutout.png
```

The Reel takes its photos from `reference/photo/` (`main.JPG` is the main one). Cut-outs are trimmed to `assets/me/*-crop.png`; see `REEL` in `work/build.mjs`.

The 10 s Reel (`node work/build.mjs ten`, render to `out/ten-reel.mp4`) uses the generated studio photos `assets/me/stand|stare|swing-crop.png`; audio is `assets/audio/ten.m4a` (72.75 s + 10 s).

The current Reel is `node work/build.mjs line` (render to `out/line-reel.mp4`): 14.75 s from 72.75 s, the whole sung line, using all ten generated images (`assets/me/*-crop.png`, `assets/audio/line.m4a`). It replaces the `ten` section.
