export function enter(args) {
    window.setColor(0x202020ff);
}

export function update(dt) {
    return true;
}

export function draw(gfx) {
    gfx.setColor(0x40c0ffff);
    gfx.fillRect(window.getWidth() / 2 - 25, window.getHeight() / 2 - 25, 50, 50);
}
