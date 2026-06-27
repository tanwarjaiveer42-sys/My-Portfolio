# Video Files Needed

Place your four cinematic videos in this folder with these **exact filenames**
(the code already references these paths):

| Filename   | Used In            | Notes                                   |
|------------|---------------------|------------------------------------------|
| `1.mp4`    | Hero section       | Most prominent — keep it dynamic/bright |
| `2.mp4`    | About section      | Subtle, used at lower opacity + blur     |
| `3.mp4`    | Projects section   | Subtle, used at lower opacity + blur     |
| `4.mp4`    | Contact section    | Subtle, used at lower opacity + blur     |

## Recommendations
- Format: `.mp4` (H.264 codec) for best browser compatibility
- Keep file size under ~8–10MB each for fast loading (compress with Handbrake or ffmpeg if needed)
- Resolution: 1920x1080 is plenty — videos are blurred/overlaid, no need for 4K
- Videos autoplay muted and loop, so make sure they loop seamlessly if possible

## Example ffmpeg compression command
```
ffmpeg -i input.mp4 -vcodec h264 -crf 28 -preset slow -an hero-bg.mp4
```
(`-an` strips audio since the videos are muted anyway, reducing file size further)

Once added, just run the dev server — they'll be picked up automatically.
