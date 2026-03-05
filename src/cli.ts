#!/usr/bin/env node
import { animate, render } from './animate';
import { EffectType } from './animate';

const args = process.argv.slice(2);

function showHelp() {
  console.log(`
Artery - ASCII Art Animation Generator

Usage:
  artery <image> [options]

Options:
  --effect, -e <effect>  Animation effect (wave, glitch, none) [default: wave]
  --width, -w <width>    Output width in characters [default: 80]
  --duration, -d <ms>    Animation duration in milliseconds [default: 5000]
  --fps <fps>            Frames per second [default: 15]
  --invert, -i           Invert brightness mapping
  --help, -h             Show this help message

Examples:
  artery photo.png
  artery logo.jpg --effect glitch --width 100
  artery avatar.png -e wave -d 10000
`);
}

async function main() {
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    showHelp();
    process.exit(0);
  }

  const imagePath = args[0];
  
  // Parse options
  const options: {
    effect?: EffectType;
    width?: number;
    duration?: number;
    fps?: number;
    invert?: boolean;
  } = {};

  for (let i = 1; i < args.length; i++) {
    const arg = args[i];
    
    if ((arg === '--effect' || arg === '-e') && args[i + 1]) {
      const effect = args[++i] as EffectType;
      if (['wave', 'glitch', 'none'].includes(effect)) {
        options.effect = effect;
      }
    } else if ((arg === '--width' || arg === '-w') && args[i + 1]) {
      options.width = parseInt(args[++i], 10);
    } else if ((arg === '--duration' || arg === '-d') && args[i + 1]) {
      options.duration = parseInt(args[++i], 10);
    } else if (arg === '--fps' && args[i + 1]) {
      options.fps = parseInt(args[++i], 10);
    } else if (arg === '--invert' || arg === '-i') {
      options.invert = true;
    }
  }

  try {
    // If no effect or 'none', just render static
    if (options.effect === 'none' || !options.effect) {
      await render(imagePath, { width: options.width, invert: options.invert });
    } else {
      await animate(imagePath, options);
    }
  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : 'Unknown error');
    process.exit(1);
  }
}

main();
