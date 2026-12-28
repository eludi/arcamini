let x = 10, y= 10;

export function enter(args) {
    console.log('enter called');
	window.setLogicalSize(320,180);
	window.setColor(0x222222ff);
}

export function update(deltaT) {
    //console.log('update', deltaT);
	x += deltaT*100;
	if(x>window.getWidth())
		x = 0;
    return true;
}

export function draw(gfx) {
	const winSzX = window.getWidth(), winSzY = window.getHeight();
	gfx.setColor(0x000000ff);
	gfx.fillRect(0,0, winSzX, winSzY);
	gfx.setColor(0xFFffFF22);
	gfx.renderImage(1,0,0);
	gfx.setColor(0xFFffFFff);
	gfx.fillRect(x,y,32,32);
	gfx.renderImage(2,64,64,0,32);
	gfx.renderImage(3,128,64,0,32);
	gfx.setColor(0xFF55557f);
	gfx.strokeLine(64,64,128,64);
	gfx.strokeLine(80,128,240,128);
	gfx.strokeRect(48,48,32,32);
	gfx.setColor(0x55aaFFff);
	gfx.renderText(0, 0,winSzY-20, "scaling test " + Math.floor(x));


	gfx.setColor(0xFFff55ff);
	let cx = 80;
	for(let r=1; r<=20; r+=2) {
		gfx.fillCircle(cx, 128, r);
		cx += 2*r + 4;
	}

	gfx.setColor(0xFF00007f);
	gfx.renderImage(2,300,96,0,32);
	gfx.setColor(0x00FF007f);
	gfx.fillCircle(300,64,16);

}
