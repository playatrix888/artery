# Artery - Interactive ASCII Art Animation Generator

A CLI tool that converts images into animated ASCII art with real-time effects for terminal displays, READMEs, and creative projects.

## Installation

```bash
cd artery
npm install
npm run build
npm link  # Makes 'artery' command available globally
```

## Usage

### Basic Usage

```bash
artery <image-path>
```

### With Options

```bash
artery photo.png --effect wave --width 100 --duration 10000
```

## Options

| Option | Alias | Description | Default |
|--------|-------|-------------|---------|
| `--effect` | `-e` | Animation effect (wave, glitch, none) | wave |
| `--width` | `-w` | Output width in characters | 80 |
| `--duration` | `-d` | Animation duration in milliseconds | 5000 |
| `--fps` | | Frames per second | 15 |
| `--invert` | `-i` | Invert brightness mapping | false |
| `--help` | `-h` | Show help message | |

## Effects

### Wave
Creates a sinusoidal horizontal wave effect across the ASCII art.

### Glitch
Applies random horizontal shifts and character corruption for a retro glitch aesthetic.

### None
Displays static ASCII art without animation.

## Examples

```bash
# Static ASCII art
artery logo.png --effect none

# Wave animation for 10 seconds
artery avatar.png -e wave -d 10000

# Glitch effect with custom width
artery photo.jpg --effect glitch --width 120
```

## API Usage

You can also use Artery programmatically:

```typescript
import { imageToAscii, applyWaveEffect } from 'artery';

const frames = await imageToAscii('image.png', { width: 80 });
const animated = applyWaveEffect(frames, frameNumber);
console.log(animated.join('\n'));
```

## Features

- **Image-to-ASCII conversion** with customizable character sets
- **Animation effects** - wave and glitch effects
- **Configurable output** - width, duration, frame rate
- **Terminal-friendly** - optimized for standard terminal displays

## License

MIT
