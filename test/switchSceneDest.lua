local now = 0.0
print('yay, switchScene worked!')

function enter(args)
    print('enter called with args:', args)
end

function input(evt, device, id, value, value2)
    if evt == 'button' and value == 1 then
        window.switchScene("switchScene.lua", "back", "to", "the", "first", "scene")
    end
end

function update(deltaT)
    now = now + deltaT
    return true
end

function draw(gfx)
    local color = (math.fmod(now, 1.0) < 0.5) and 0xFFFFFFFF or 0x55FF55FF
    gfx.setColor(color)
    gfx.renderText(0, window.getWidth()/2, window.getHeight()/2, 'yay, switchScene worked!', 1)
end

function leave()
    print('leave called')
end
