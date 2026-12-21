import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";

export function objHubol() {
    return Sprite.from(Tx.Characters.Hubol)
        .anchored(0.5, 1)
        .mixin(mxnFxFlip)
        .track(objHubol);
}
