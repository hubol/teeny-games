import { DisplayObject } from "pixi.js";
import { Rng } from "../../../lib/math/rng";
import { scene } from "../../globals";

export function mxnFxBoilSine(obj: DisplayObject, key: "position" | "pivot", strength: number) {
    const f0 = Rng.float(0.3, 1);
    const f1 = Rng.float(0.3, 1);
    const t0 = Rng.float(6.28);
    const t1 = Rng.float(6.28);

    return obj
        .step(self =>
            self[key].set(
                Math.sin(scene.ticker.ticks / 15 * f0 + t0) * strength,
                Math.sin(scene.ticker.ticks / 15 * f1 + t1) * strength,
            )
        );
}
