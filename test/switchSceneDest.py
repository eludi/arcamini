import math, sys
from arcamini import window

now = 0.0
print("yay, switchScene worked!")

def enter(args):
    print("enter called with args:", args)

def input(evt, device, id, value, value2):
    if evt == 'button' and value == 1:
        window.switchScene("switchScene.py", "back", "to", "the", "first", "scene")

def update(deltaT):
    global now
    now += deltaT
    return True

def draw(gfx):
    gfx.setColor(0xFFFFFFFF if math.fmod(now,1.0) < 0.5 else 0x55FF55FF)
    gfx.renderText(0, window.getWidth()/2, window.getHeight()/2, "yay, switchScene worked!", 1)

def leave():
    print("leave called")
