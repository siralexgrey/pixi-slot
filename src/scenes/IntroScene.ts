import { Container, Text } from "pixi.js";

export class IntroScene extends Container {
  constructor(title: string, screenWidth: number, screenHeight: number) {
    super();
    const text = new Text({
      text: title,
      style: { fontFamily: "Arial", fontSize: 32, fill: 0xf1e7d0 },
    });
    text.anchor.set(0.5);
    text.position.set(screenWidth / 2, screenHeight / 2);
    this.addChild(text);
  }
}
