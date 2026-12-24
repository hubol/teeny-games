import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";
import { mxnHubol } from "../mixins/mxn-hubol";

export function objHubol() {
    return Sprite.from(Tx.Characters.Hubol)
        .anchored(0.5, 1)
        .mixin(mxnFxFlip)
        .mixin(mxnHubol, Tx.Characters.HubolSpeak)
        .track(objHubol);
}
