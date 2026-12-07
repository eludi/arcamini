from arcamini import window, resource, audio

def enter(args):
    window.setColor(0x202020ff)

def update(dt):
    return True

def draw(gfx):
    gfx.setColor(0x40c0ffff)
    gfx.fillRect(window.getWidth() / 2 - 25, window.getHeight() / 2 - 25, 50, 50)
