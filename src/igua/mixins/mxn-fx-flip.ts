import { Container } from "pixi.js";
import { scene } from "../globals";

export function mxnFxFlip(obj: Container) {
    return obj
        .step(self => self.flipH(scene.ticker.ticks % 14 < 7 ? -1 : 1));
}
