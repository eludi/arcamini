let img = resource.getImage("test.png");
let rings = resource.getTileGrid(resource.getImage("rings.svg", 1.0, 0.5, 0.5), 5);
let font = resource.getFont("Viafont.ttf", 32);
let sample = resource.getAudio("ding.wav");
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
    console.log("window dimensions:", window.width(), window.height());
    window.color(0x000055ff);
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
    gfx.color(0xFF0000FF);
    gfx.lineWidth(2.0);
    gfx.fillRect(120, 10, 100, 50);
    gfx.drawRect(230, 10, 100, 50);
    gfx.fillCircle(60, 35, 25);
    gfx.drawCircle(360, 35, 25);
    gfx.drawLine(0, 0, 100, 100);
    gfx.fillText(font, 20, 120, "Hello", 0);
    gfx.color(0xFFffFFff);
    gfx.clipRect(50+frame%224,200,32,256);
    gfx.drawImage(img, 50, 200);
    gfx.clipRect(0,0,-1,-1);

    gfx.save();
    const tile = Math.floor(frame / 6) % 5;
    gfx.color(0xFFFFFFFF - 0x333300*tile);
    gfx.transform(window.width()-32, window.height()-32, 0, 2);
    gfx.drawImage(rings + tile, 0, 0);
    gfx.restore();

    if (frame < 2) {
        console.log("draw called at frame", frame);
    }
    frame += 1;
}

export function leave() {
    console.log("leave called");
}
