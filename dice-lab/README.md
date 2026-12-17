# DiceLab

A browser-based dice shake experiment by **Mahfuz Islam Khan Jabed**.

**[Open DiceLab](https://jabedkhanjb.github.io/NGG/dice-lab/)** · [Author](https://github.com/jabedkhanjb)

Play the synthetic demo, or choose a 1–12 second clip up to 60 MB. Record one die under a cup with a fixed camera. End before revealing the die. Use a format the browser can decode, preferably H.264 MP4 with AAC. Scrub the timeline, change playback speed or export measurements as JSON. No account, server processing, API key or model download is required. Videos stay on the device.

## Interpreting the display

- Motion measures average absolute green-channel change across 80 × 48 frames sampled about 12 times per second. It includes camera movement and background changes. It does not track the cup rim.
- Audio uses 10 ms RMS windows on the first decoded channel. Peaks above 12% of the clip maximum and 2.35 times a moving baseline are marked with a 75 ms refractory period. Speech and other noises can trigger markers. Missing or unsupported audio gives a motion-only run.
- A seeded generator varies initial rotation, spin, restitution and direction of shaking. Motion scales horizontal forces and lift. Audio events add upward and rotational impulses. The cup is a fixed twelve-sided enclosure in arbitrary units. The animation and contact markers show the first trial.
- The physics engine steps at 90 Hz. After the clip, each trial continues for 1.65 seconds and the most upward face is counted. The chart shows counts across 128 trials, rounded to one decimal percent. It does not measure prediction accuracy, calibrated probabilities or the actual hidden result. No Astra or other AI inference runs here.

## Run and modify

Download index.html and open it in a modern browser, or serve this folder with python3 -m http.server 8000. All styles, rendering, media analysis and a minified cannon-es 0.20.0 bundle with the included license are inline. The readable simulation source is physics.js.

To change the physics, install cannon-es@0.20.0 and esbuild, then run the command below. Replace the bundled line after the license and before the application script in index.html with the resulting file contents.

    npx esbuild physics.js --bundle --minify --outfile=engine.js

For a quick check, play the demo, try a silent video, test a clip with isolated taps, then export the JSON. The six counts should sum to 128. To evaluate guesses, record predictions before revealing each roll and retain every trial including misses.
