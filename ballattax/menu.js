// menu.js - Arcaqjs/QuickJS port

import beeper from './beeper.js';
import { switchScene } from './scene_manager.js';
import gameScene from './game.js';
const bgColor = 0xFF4080FF;
const winSzX = window.getWidth();
const winSzY = window.getHeight();
const sc = Math.min(winSzX / 640, winSzY / 480);
const title = resource.loadImage('BALLATTAX.svg', sc, 0.5, 0.5);
const font = resource.loadFont('SpaceGrotesk-Bold.ttf', Math.floor(32 * sc));
let selIndex = -1;
const menu = [ { label: 'single player' }, { label: 'multiplayer' }, { label: 'exit' } ];
let prevInputY = 0;
let running = true;

function triggerMenuEvent(index) {
    if (index < 0) {
        return;
    } else if (index === 2) {
        running = false;
        return;
    }
    switchScene(gameScene, { players: index + 1 });
}

const scene = {
    enter(args) {
        for (let i = 0; i < menu.length; i++) {
            menu[i].x = winSzX / 2;
            menu[i].y = winSzY / 2 + 40 * sc * (i + 1);
        }
    },
    update(dt, inputs) {
        if (inputs[0].buttons[0] !== 0) {
            triggerMenuEvent(selIndex);
        }
        if (prevInputY === 0 && inputs[0].axes[1] !== 0) {
            beeper.beep(inputs[0].axes[1] < 0 ? 60 : 120, 0.01, 0.2);
            selIndex += (inputs[0].axes[1] > 0) ? 1 : -1;
            if (selIndex >= menu.length) {
                selIndex = 0;
            } else if (selIndex < 0) {
                selIndex = menu.length - 1;
            }
        }
        prevInputY = inputs[0].axes[1];
        return running;
    },
    draw(gfx) {
        gfx.setColor(bgColor);
        gfx.fillRect(0, 0, winSzX, winSzY);
        gfx.setColor(0xFFFFFFFF);
        gfx.renderImage(title, winSzX / 2, winSzY * 0.3);
        for (let i = 0; i < menu.length; i++) {
            if (i === selIndex) {
                gfx.setColor(0xFFFFFFFF);
            } else {
                gfx.setColor(0xFFFFFF80);
            }
            gfx.renderText(font, menu[i].x, menu[i].y, menu[i].label, 1);
        }
    }
};

export default scene;
