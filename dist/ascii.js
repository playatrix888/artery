"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.imageToAscii = imageToAscii;
exports.applyWaveEffect = applyWaveEffect;
exports.applyGlitchEffect = applyGlitchEffect;
const sharp_1 = __importDefault(require("sharp"));
// ASCII character set from dark to light
const ASCII_CHARS = '@%#*+=-:. ';
async function imageToAscii(imagePath, options = {}) {
    const { width = 80, chars = ASCII_CHARS, invert = false } = options;
    // Load and process image
    const image = (0, sharp_1.default)(imagePath);
    const metadata = await image.metadata();
    // Calculate height to maintain aspect ratio (chars are taller than wide)
    const aspectRatio = metadata.height / metadata.width;
    const targetWidth = width;
    const targetHeight = Math.floor(width * aspectRatio * 0.5);
    // Resize and get grayscale pixels
    const { data, info } = await image
        .resize(targetWidth, targetHeight)
        .grayscale()
        .raw()
        .toBuffer({ resolveWithObject: true });
    const lines = [];
    for (let y = 0; y < info.height; y++) {
        let line = '';
        for (let x = 0; x < info.width; x++) {
            const pixelIndex = y * info.width + x;
            const brightness = data[pixelIndex];
            // Map brightness to character
            let charIndex = Math.floor((brightness / 255) * (chars.length - 1));
            if (invert)
                charIndex = chars.length - 1 - charIndex;
            line += chars[charIndex];
        }
        lines.push(line);
    }
    return lines;
}
function applyWaveEffect(lines, frame, amplitude = 3) {
    return lines.map((line, y) => {
        const offset = Math.sin((y + frame) * 0.2) * amplitude;
        const spaces = ' '.repeat(Math.max(0, Math.floor(offset)));
        return spaces + line;
    });
}
function applyGlitchEffect(lines, frame) {
    return lines.map((line, y) => {
        // Random horizontal shift based on frame
        if (Math.random() < 0.1) {
            const shift = Math.floor(Math.random() * 5) * (frame % 2 === 0 ? 1 : -1);
            if (shift > 0) {
                return '█'.repeat(shift) + line.slice(0, -shift);
            }
            else if (shift < 0) {
                return line.slice(-shift) + '█'.repeat(-shift);
            }
        }
        // Random character replacement
        if (Math.random() < 0.05) {
            const chars = line.split('');
            const idx = Math.floor(Math.random() * chars.length);
            chars[idx] = String.fromCharCode(33 + Math.floor(Math.random() * 94));
            return chars.join('');
        }
        return line;
    });
}
