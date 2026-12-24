import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Rng } from "../../lib/math/rng";
import { VectorSimple } from "../../lib/math/vector-type";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";
import { mxnHubol } from "../mixins/mxn-hubol";

export function objHubol(startPosition: VectorSimple) {
    const api = {
        startPosition,
    };

    return Sprite.from(Tx.Characters.Hubol)
        .anchored(0.5, 1)
        .mixin(mxnFxFlip)
        .mixin(mxnHubol, Tx.Characters.HubolSpeak)
        .track(objHubol)
        .merge({ objHubol: api })
        .step(self => self.moveTowards(startPosition, Rng.float()));
}
