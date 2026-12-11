import type { Container } from "pixi.js";
import { Application, Assets } from "pixi.js";
import { LoadingScene } from "./view/scenes/LoadingScene";
import { GameScene } from "./view/scenes/GameScene";
import { IntroScene } from "./view/scenes/IntroScene";
import { wait } from "./utils/wait";
import {
  APP,
  GAP,
  LOADING,
  REEL_BG_COLOR,
  REEL_PADDING,
  REEL_WIDTH,
  REEL_HEIGHT,
  SPIN_BUTTON,
  STOP_BUTTON,
  SYMBOL_PADDING,
  SYMBOL_SIZE,
} from "./config/view";
import { HIGH_SYMBOLS, REEL, ROW, STRIP_LENGTH, SYMBOLS } from "./config/game";
import { GameModel } from "./model/GameModel";

async function init() {
  const symbolAssets = SYMBOLS.map((value) => {
    return { alias: value, src: `/assets/symbols/${value}.png` };
  });
  let currentScene: Container | undefined;

  const app = new Application();
  await app.init(APP);

  const element = document.getElementById("pixi-container");
  element?.appendChild(app.canvas);

  const loadingScene = new LoadingScene({
    width: LOADING.width,
    height: LOADING.height,
    bgColor: LOADING.bgColor,
    fgColor: LOADING.fgColor,
    screenWidth: app.screen.width,
    screenHeight: app.screen.height,
  });

  const introScene = new IntroScene(
    "PIXI-SLOT",
    app.screen.width,
    app.screen.height,
  );

  Assets.addBundle("symbols", symbolAssets);
  switchScene(loadingScene);

  await Assets.loadBundle(
    "symbols",
    loadingScene.onProgress.bind(loadingScene),
  );
  switchScene(introScene);
  SYMBOLS.forEach((id) => {
    const texture = Assets.get(id);
    texture.source.scaleMode = "nearest";
  });
  const gameModel = new GameModel();
  const gameScene = new GameScene(
    {
      padding: REEL_PADDING,
      reelSet: {
        columns: REEL,
        gap: GAP,
        reel: {
          width: REEL_WIDTH,
          height: REEL_HEIGHT,
          rows: ROW,
          bgColor: REEL_BG_COLOR,
          stripLength: STRIP_LENGTH,
          symbolOptions: {
            size: SYMBOL_SIZE,
            padding: SYMBOL_PADDING,
          },
          symbolsList: SYMBOLS,
          highSymbols: HIGH_SYMBOLS,
        },
      },
      spinButton: SPIN_BUTTON,
      stopButton: STOP_BUTTON,
      screen: {
        width: app.screen.width,
        height: app.screen.height,
      },
    },
    gameModel,
  );
  switchScene(gameScene, 2000);

  app.ticker.add(() => {
    gameScene.update();
  });

  function switchScene(newScene: Container, delay: number = 0): Promise<void> {
    return wait(delay).then(() => {
      if (currentScene) {
        app.stage.removeChild(currentScene);
      }
      app.stage.addChild(newScene);
      currentScene = newScene;
    });
  }
}

init();
