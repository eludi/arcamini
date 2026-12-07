let img = resource.loadImage("test.png");
let rings = resource.createTileGrid(resource.loadImage("rings.svg", 1.0, 0.5, 0.5), 5);
let font = resource.loadFont("Viafont.ttf", 32);
let sample = resource.loadAudio("ding.wav");
function createBeep(freq, dur, vol = 1.0) {
    let data = [];
    for (let n = 0; n < Math.floor(44100 * dur); n++) {
        data.push(Math.sin(2 * Math.PI * freq * n / 44100) * vol);
    }
    return resource.createAudio(data);
}
let tone880 = createBeep(880, 1.0);

resource.setStorageItem("key", "value");
let val = resource.getStorageItem("key");
console.log("Storage value:", val);

let frame = 0;

export function enter(args) {
    console.log("enter called, args:", args);
    console.log("window dimensions:", window.getWidth(), window.getHeight());
    window.setColor(0x000055ff);
    audio.replay(sample, 1, 0.5);
    let track = audio.replay(tone880, 0.5, -0.5);
    audio.volume(track, 0.0, 1.0); // fade out over 1 second

    console.log("query image w/h:", resource.queryImage(img, "width"), resource.queryImage(img, "height"));
    try {
        resource.queryImage(999999, "width");
        console.log("query image invalid handle: BUG - did not throw");
    } catch(e) {
        console.log("query image invalid handle correctly threw:", e.message);
    }
    console.log("query audio channels/frames/sampleRate:", resource.queryAudio(sample, "channels"), resource.queryAudio(sample, "frames"), resource.queryAudio(sample, "sampleRate"));
    console.log("query font w/h/ascent/descent:", resource.queryFont(font, "width", "Hello"), resource.queryFont(font, "height", "Hello"), resource.queryFont(font, "ascent", "Hello"), resource.queryFont(font, "descent", "Hello"));
    console.log("query font default str:", resource.queryFont(font, "width"));
}

export function input(evt, device, id, value, value2) {
    console.log(`input(${evt}, ${device}, ${id}, ${value}, ${value2})`);
}

export function update(deltaT) {
    if (frame < 2) {
        console.log(`update called with deltaT ${deltaT} at frame ${frame}`);
    }
    return true;
}

export function draw(gfx) {
    gfx.setColor(0xFF0000FF);
    gfx.setLineWidth(2.0);
    gfx.fillRect(120, 10, 100, 50);
    gfx.strokeRect(230, 10, 100, 50);
    gfx.fillCircle(60, 35, 25);
    gfx.strokeCircle(360, 35, 25);
    gfx.strokeLine(0, 0, 100, 100);
    gfx.renderText(font, 20, 120, "Hello", 0);
    gfx.setColor(0xFFffFFff);
    gfx.clipRect(50+frame%224,200,32,256);
    gfx.renderImage(img, 50, 200);
    gfx.clipRect(0,0,-1,-1);

    gfx.save();
    const tile = Math.floor(frame / 6) % 5;
    gfx.setColor(0xFFFFFFFF - 0x333300*tile);
    gfx.translateRotateScale(window.getWidth()-32, window.getHeight()-32, 0, 2);
    gfx.renderImage(rings + tile, 0, 0);
    gfx.restore();

    if (frame < 2) {
        console.log("draw called at frame", frame);
    }
    frame += 1;
}

export function leave() {
    console.log("leave called");
}
