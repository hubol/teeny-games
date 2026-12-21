import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";

export function objCole() {
    return Sprite.from(Tx.Characters.Cole)
        .anchored(0.5, 1)
        .mixin(mxnFxFlip);
}
