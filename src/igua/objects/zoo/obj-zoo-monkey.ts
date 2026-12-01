import { Graphics, Sprite } from "pixi.js";
import { Sfx } from "../../../assets/sounds";
import { Tx } from "../../../assets/textures";
import { blendColor } from "../../../lib/color/blend-color";
import { sleep } from "../../../lib/game-engine/routines/sleep";
import { RgbInt } from "../../../lib/math/number-alias-types";
import { Rng } from "../../../lib/math/rng";
import { AdjustColor } from "../../../lib/pixi/adjust-color";
import { container } from "../../../lib/pixi/container";
import { scene } from "../../globals";
import { PhotoboothDisplay } from "../../launch/photobooth-display";
import { mxnFxBoilSine } from "../../mixins/fx/mxn-fx-boil-sine";
import { objIndexedSprite } from "../utils/obj-indexed-sprite";

const txsMonkeyLeaves = Tx.Zoo.MonkeyLeaves.split({ count: 2 });

const monkeyTxIndices = {
    tailEnd: 0,
    torso: 1,
    stick: 2,
    noggin: 3,
    face: 4,
};

const poseTxs = {
    default: Tx.Zoo.Monkey.split({ width: 350 }),
    ook: Tx.Zoo.MonkeyOok.split({ width: 350 }),
};

export function objZooMonkey(tint: RgbInt, maxStretch: number) {
    let pose: keyof typeof poseTxs = "default";

    function objMonkeySprite(subimage: keyof typeof monkeyTxIndices) {
        function getTexture() {
            return poseTxs[pose][monkeyTxIndices[subimage]];
        }

        return Sprite.from(getTexture())
            .step(self => self.texture = getTexture());
    }

    const torsoObj = container(
        objMonkeySprite("noggin")
            .mixin(mxnFxBoilSine, "position", 5)
            .tinted(tint),
        objMonkeySprite("torso")
            .tinted(tint),
        objMonkeySprite("face")
            .mixin(mxnFxBoilSine, "position", 16),
    );

    const f = Rng.float(0.5, 0.75);
    const t = Rng.float(6.28);

    const stickTint = tint === 0xffffff ? 0x68D190 : 0x40AD8C;
    return container(
        Sprite.from(Tx.Zoo.MonkeyVines)
            .tinted(stickTint)
            .at(-30, -129),
        // objMonkeySprite("stick")
        //     .tinted(stickTint),
        // objIndexedSprite(txsMonkeyLeaves)
        //     .coro(function* (self) {
        //         while (true) {
        //             self.textureIndex = Rng.int(txsMonkeyLeaves.length);
        //             yield sleep(Rng.int(500, 1000));
        //         }
        //     })
        //     .at(-90, 0)
        //     .tinted(AdjustColor.pixi(stickTint).saturate(0.2).lighten(0.2).toPixi()),
        objMonkeySprite("tailEnd")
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
                self.beginFill(0xD36021).drawRect(139, 97, 17, torsoObj.y + 2);
            }),
    )
        .coro(function* (self) {
            while (true) {
                yield sleep(Rng.int(5000, 8000));
                // TODO might need utility mixin
                if (self.worldVisible && PhotoboothDisplay.mode === "capture") {
                    self.play(Sfx.Zoo.Ook.rate(0.25, 1));
                }
                pose = "ook";
                yield sleep(500);
                pose = "default";
            }
        });
}
