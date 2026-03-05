"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.animate = animate;
exports.render = render;
const ascii_1 = require("./ascii");
async function animate(imagePath, options = {}) {
    const { effect = 'wave', duration = 5000, fps = 15, ...asciiOptions } = options;
    // Convert image to ASCII
    const frames = await (0, ascii_1.imageToAscii)(imagePath, asciiOptions);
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
            displayFrames = (0, ascii_1.applyWaveEffect)(frames, frameCount);
        }
        else if (effect === 'glitch') {
            displayFrames = (0, ascii_1.applyGlitchEffect)(frames, frameCount);
        }
        // Move cursor to top and render
        process.stdout.write('\x1b[H');
        console.log(displayFrames.join('\n'));
        frameCount++;
        setTimeout(animateFrame, frameDelay);
    };
    animateFrame();
}
async function render(imagePath, options = {}) {
    const frames = await (0, ascii_1.imageToAscii)(imagePath, options);
    console.log(frames.join('\n'));
}
