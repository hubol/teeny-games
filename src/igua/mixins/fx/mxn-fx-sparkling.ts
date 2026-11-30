import { DisplayObject } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { Rng } from "../../../lib/math/rng";
import { objEphemeralSprite } from "../../objects/obj-ephemeral-sprite";
import { mxnFxSpawnMany } from "./mxn-fx-spawn-many";

export function mxnFxSparkling(obj: DisplayObject) {
    return obj
        .mixin(mxnFxSpawnMany, { perFrame: 0.1, spawnObj: objFxSparkle });
}

const txs = Tx.Fx.Sparkle64Px.split({ width: 64 });

function objFxSparkle() {
    const scale = Rng.float(0.5, 1);
    const obj = objEphemeralSprite(txs, Rng.float(0.2, 0.3))
        .scaled(scale, scale)
        .anchored(0.5, 0.5);
    obj.alpha = Rng.float(0.5, 1);
    return obj;
}
