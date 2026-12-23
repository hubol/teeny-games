import { DisplayObject } from "pixi.js";
import { Integer } from "../../lib/math/number-alias-types";
import { VectorSimple } from "../../lib/math/vector-type";

export function mxnMissileTarget(obj: DisplayObject) {
    const api = {
        takeDamage(damageObj: DisplayObject, impactSpeed: VectorSimple, amount: Integer) {
        },
    };

    return obj
        .merge({ mxnMissileTarget: api })
        .track(mxnMissileTarget);
}
