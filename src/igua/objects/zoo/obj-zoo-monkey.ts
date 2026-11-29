import { Graphics, Sprite } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { blendColor } from "../../../lib/color/blend-color";
import { Rng } from "../../../lib/math/rng";
import { container } from "../../../lib/pixi/container";
import { scene } from "../../globals";
import { mxnFxBoilSine } from "../../mixins/fx/mxn-fx-boil-sine";

const [txTailEnd, txTorso, txStick, txNoggin, txFace] = Tx.Zoo.Monkey.split({ width: 350 });

export function objZooMonkey() {
    const torsoObj = container(
        Sprite.from(txTorso),
        Sprite.from(txNoggin)
            .mixin(mxnFxBoilSine, "position", 5),
        Sprite.from(txFace)
            .mixin(mxnFxBoilSine, "position", 16),
    );

    const f = Rng.float(0.5, 0.75);
    const t = Rng.float(6.28);

    return container(
        Sprite.from(txStick)
            .tinted(blendColor(0x43743a, 0x8a9626, Rng.float())),
        Sprite.from(txTailEnd),
        torsoObj
            .step(self => self.y = (Math.sin(scene.ticker.ticks / 15 * f + t) + 1) * 50),
        new Graphics()
            .step(self => {
                self.clear();
                if (torsoObj.y <= 0) {
                    return;
                }
                self.beginFill(0x965D21).drawRect(139, 97, 17, torsoObj.y);
            }),
    );
}
