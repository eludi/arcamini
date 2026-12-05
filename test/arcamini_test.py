from arcamini import resource, window, audio
import math

img = resource.getImage("test.png")
rings = resource.getTileGrid(resource.getImage("rings.svg", 1.0, 0.5, 0.5), 5)
font = resource.getFont("Viafont.ttf", 32)
sample = resource.getAudio("ding.wav")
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
    print("window dimensions:", window.width(), window.height())
    window.color(0x000055ff)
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
    gfx.color(0xFF0000FF)
    gfx.lineWidth(2.0)
    gfx.fillRect(120, 10, 100, 50)
    gfx.drawRect(230, 10, 100, 50)
    gfx.fillCircle(60, 35, 25)
    gfx.drawCircle(360, 35, 25)
    gfx.drawLine(0, 0, 100, 100)
    gfx.fillText(font, 20, 120, "Hello", 0)
    gfx.color(0xFFffFFff)
    gfx.clipRect(50+frame%224,200,32,256)
    gfx.drawImage(img, 50, 200)
    gfx.clipRect(0,0,-1,-1)

    gfx.save()
    tile = (frame // 6) % 5
    gfx.color(0xFFFFFFFF - 0x333300*tile)
    gfx.transform(window.width()-32, window.height()-32, 0, 2)
    gfx.drawImage(rings + tile, 0,0)
    gfx.restore()

    if frame < 2:
        print("draw called at frame", frame)
    frame += 1

def leave():
    print("leave called")
