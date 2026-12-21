import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";

const [txDefault, txInjured] = Tx.Characters.Whore.split({ count: 2 });

export function objWhore() {
    return Sprite.from(txDefault)
        .anchored(0.5, 1)
        .mixin(mxnFxFlip)
        .track(objWhore);
}
