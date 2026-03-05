"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Simple test script that generates ASCII art from a test pattern
const ascii_1 = require("./ascii");
async function test() {
    console.log('Testing Artery ASCII Art Generator...\n');
    // Create a simple test image file
    const sharp = require('sharp');
    // Generate a simple test pattern
    const width = 100;
    const height = 50;
    const buffer = Buffer.alloc(width * height * 3);
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 3;
            // Create a gradient pattern
            buffer[idx] = (x / width) * 255; // R
            buffer[idx + 1] = (y / height) * 255; // G
            buffer[idx + 2] = 128; // B
        }
    }
    // Save as test image
    await sharp(buffer, { raw: { width, height, channels: 3 } })
        .png()
        .toFile('test-pattern.png');
    console.log('Created test-pattern.png\n');
    // Test basic conversion
    console.log('=== Basic ASCII Conversion ===');
    const ascii = await (0, ascii_1.imageToAscii)('test-pattern.png', { width: 60 });
    console.log(ascii.join('\n'));
    console.log('\n=== Wave Effect ===');
    const waveFrame = (0, ascii_1.applyWaveEffect)(ascii, 0, 5);
    console.log(waveFrame.join('\n'));
    console.log('\n✓ All tests passed!');
}
test().catch(console.error);
