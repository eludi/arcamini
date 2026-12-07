let now = 0.0;

export function enter(arg) {
    console.log('enter', arg);
}

export function update(deltaT) {
    now += deltaT;
    if (now > 3.0) {
        window.switchScene('switchSceneDest.js', 'current_time', now);
    }
    return true;
}

export function draw(gfx) {
    gfx.setColor(0xFF5555FF);
    gfx.renderText(0, window.getWidth()/2, window.getHeight()/2, 'original main file', 1);
}
