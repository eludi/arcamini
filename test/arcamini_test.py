from arcamini import resource, window, audio
import math

img = resource.loadImage("test.png")
rings = resource.createTileGrid(resource.loadImage("rings.svg", 1.0, 0.5, 0.5), 5)
font = resource.loadFont("Viafont.ttf", 32)
sample = resource.loadAudio("ding.wav")
def createBeep(freq, dur, vol=1.0):
    return resource.createAudio([math.sin(2 * math.pi * freq * n / 44100) * vol
        for n in range(int(44100 * dur))])
tone880 = createBeep(880, 1.0)

resource.setStorageItem("key", "value")
val = resource.getStorageItem("key")
print("Storage value:", val)

frame = 0

# window module
def enter(args):
    print("enter called, args:", args)
    print("window dimensions:", window.getWidth(), window.getHeight())
    window.setColor(0x000055ff)
    audio.replay(sample, 1, 0.5)
    track = audio.replay(tone880, 0.5, -0.5)
    audio.volume(track, 0.0, 1.0) # fade out over 1 second

    print("query image w/h:", resource.queryImage(img, "width"), resource.queryImage(img, "height"))
    try:
        resource.queryImage(999999, "width")
        print("query image invalid handle: BUG - did not throw")
    except Exception as e:
        print("query image invalid handle correctly threw:", e)
    print("query audio channels/frames/sampleRate:", resource.queryAudio(sample, "channels"), resource.queryAudio(sample, "frames"), resource.queryAudio(sample, "sampleRate"))
    print("query font w/h/ascent/descent:", resource.queryFont(font, "width", "Hello"), resource.queryFont(font, "height", "Hello"), resource.queryFont(font, "ascent", "Hello"), resource.queryFont(font, "descent", "Hello"))
    print("query font default str:", resource.queryFont(font, "width"))

def input(evt, device, id, value, value2):
    print(f"input({evt}, {device}, {id}, {value}, {value2})")

def update(deltaT):
    global frame
    if frame < 2:
        print(f"update called with deltaT {deltaT} at frame {frame}")
    return True

def draw(gfx):
    global frame
    gfx.setColor(0xFF0000FF)
    gfx.setLineWidth(2.0)
    gfx.fillRect(120, 10, 100, 50)
    gfx.strokeRect(230, 10, 100, 50)
    gfx.fillCircle(60, 35, 25)
    gfx.strokeCircle(360, 35, 25)
    gfx.strokeLine(0, 0, 100, 100)
    gfx.renderText(font, 20, 120, "Hello", 0)
    gfx.setColor(0xFFffFFff)
    gfx.clipRect(50+frame%224,200,32,256)
    gfx.renderImage(img, 50, 200)
    gfx.clipRect(0,0,-1,-1)

    gfx.save()
    tile = (frame // 6) % 5
    gfx.setColor(0xFFFFFFFF - 0x333300*tile)
    gfx.translateRotateScale(window.getWidth()-32, window.getHeight()-32, 0, 2)
    gfx.renderImage(rings + tile, 0,0)
    gfx.restore()

    if frame < 2:
        print("draw called at frame", frame)
    frame += 1

def leave():
    print("leave called")
