import { Graphics, Sprite } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { blendColor } from "../../../lib/color/blend-color";
import { RgbInt } from "../../../lib/math/number-alias-types";
import { Rng } from "../../../lib/math/rng";
import { container } from "../../../lib/pixi/container";
import { scene } from "../../globals";
import { mxnFxBoilSine } from "../../mixins/fx/mxn-fx-boil-sine";

const [txTailEnd, txTorso, txStick, txNoggin, txFace] = Tx.Zoo.Monkey.split({ width: 350 });

export function objZooMonkey(tint: RgbInt, maxStretch: number) {
    const torsoObj = container(
        Sprite.from(txTorso)
            .tinted(tint),
        Sprite.from(txNoggin)
            .mixin(mxnFxBoilSine, "position", 5)
            .tinted(tint),
        Sprite.from(txFace)
            .mixin(mxnFxBoilSine, "position", 16),
    );

    const f = Rng.float(0.5, 0.75);
    const t = Rng.float(6.28);

    const stickTint = blendColor(0x43743a, 0x8a9626, Rng.float());
    return container(
        new Graphics()
            .lineStyle(18, stickTint)
            .moveTo(89, 47)
            .lineTo(89 - 256 * 1.3, 47 - 60 * 1.3)
            .moveTo(285, 10)
            .lineTo(290 + 230, 10 - 96),
        Sprite.from(txStick)
            .tinted(stickTint),
        Sprite.from(txTailEnd)
            .tinted(tint),
        torsoObj
            .step(self => self.y = (Math.sin(scene.ticker.ticks / 15 * f + t) + 1) * maxStretch),
        new Graphics()
            .tinted(tint)
            .step(self => {
                self.clear();
                if (torsoObj.y <= 0) {
                    return;
                }
                self.beginFill(0x965D21).drawRect(139, 97, 17, torsoObj.y + 2);
            }),
    );
}
