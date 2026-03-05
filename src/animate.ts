import { imageToAscii, applyWaveEffect, applyGlitchEffect, AsciiOptions } from './ascii';

export type EffectType = 'wave' | 'glitch' | 'none';

export interface AnimateOptions extends AsciiOptions {
  effect?: EffectType;
  duration?: number;
  fps?: number;
}

export async function animate(
  imagePath: string,
  options: AnimateOptions = {}
): Promise<void> {
  const {
    effect = 'wave',
    duration = 5000,
    fps = 15,
    ...asciiOptions
  } = options;

  // Convert image to ASCII
  const frames = await imageToAscii(imagePath, asciiOptions);
  
  const frameDelay = 1000 / fps;
  const totalFrames = Math.floor((duration / frameDelay));
  const startTime = Date.now();

  // Clear screen and hide cursor
  process.stdout.write('\x1b[2J\x1b[H\x1b[?25l');

  let frameCount = 0;
  
  const animateFrame = () => {
    if (Date.now() - startTime >= duration) {
      // Show cursor and exit
      process.stdout.write('\x1b[?25h\n');
      return;
    }

    // Apply effect
    let displayFrames = frames;
    if (effect === 'wave') {
      displayFrames = applyWaveEffect(frames, frameCount);
    } else if (effect === 'glitch') {
      displayFrames = applyGlitchEffect(frames, frameCount);
    }

    // Move cursor to top and render
    process.stdout.write('\x1b[H');
    console.log(displayFrames.join('\n'));

    frameCount++;
    setTimeout(animateFrame, frameDelay);
  };

  animateFrame();
}

export async function render(
  imagePath: string,
  options: AsciiOptions = {}
): Promise<void> {
  const frames = await imageToAscii(imagePath, options);
  console.log(frames.join('\n'));
}
