img = resource.loadImage("test.png")
rings = resource.createTileGrid(resource.loadImage("rings.svg", 1.0, 0.5, 0.5), 5)
font = resource.loadFont("Viafont.ttf", 32)
sample = resource.loadAudio("ding.wav")
function createBeep(freq, dur, vol)
    vol = vol or 1.0
    local data = {}
    for n = 0, math.floor(44100 * dur) - 1 do
        data[n+1] = math.sin(2 * math.pi * freq * n / 44100) * vol
    end
    return resource.createAudio(data)
end
tone880 = createBeep(880, 1.0)

resource.setStorageItem("key", "value")
local val = resource.getStorageItem("key")
print("Storage value:", val)

frame = 0

function enter(args)
    print("enter called, args:", args)
    print("window dimensions:", window.getWidth(), window.getHeight())
    window.setColor(0x000055ff)
    audio.replay(sample, 1, 0.5)
    local track = audio.replay(tone880, 0.5, -0.5)
    audio.volume(track, 0.0, 1.0) -- fade out over 1 second

    print("query image w/h:", resource.queryImage(img, "width"), resource.queryImage(img, "height"))
    local ok, err = pcall(function() resource.queryImage(999999, "width") end)
    if ok then print("query image invalid handle: BUG - did not throw")
    else print("query image invalid handle correctly threw:", err) end
    print("query audio channels/frames/sampleRate:", resource.queryAudio(sample, "channels"), resource.queryAudio(sample, "frames"), resource.queryAudio(sample, "sampleRate"))
    print("query font w/h/ascent/descent:", resource.queryFont(font, "width", "Hello"), resource.queryFont(font, "height", "Hello"), resource.queryFont(font, "ascent", "Hello"), resource.queryFont(font, "descent", "Hello"))
    print("query font default str:", resource.queryFont(font, "width"))
end

function input(evt, device, id, value, value2)
    print(string.format("input(%s, %s, %s, %s, %s)", tostring(evt), tostring(device), tostring(id), tostring(value), tostring(value2)))
end

function update(deltaT)
    if frame < 2 then
        print(string.format("update called with deltaT %s at frame %d", tostring(deltaT), frame))
    end
    return true
end

function draw(gfx)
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
    local tile = (frame // 6) % 5
    gfx.setColor(0xFFFFFFFF - 0x333300*tile)
    gfx.translateRotateScale(window.getWidth()-32, window.getHeight()-32, 0, 2)
    gfx.renderImage(rings + tile, 0,0)
    gfx.restore()

    if frame < 2 then
        print("draw called at frame", frame)
    end
    frame = frame + 1
end

function leave()
    print("leave called")
end
