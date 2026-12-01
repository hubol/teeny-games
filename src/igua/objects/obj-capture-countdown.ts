import { Sprite, Texture } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { Sound } from "../../lib/game-engine/audio/sound";
import { factor, interp, interpv } from "../../lib/game-engine/routines/interp";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { mxnFxBoilDisplacement } from "../mixins/fx/mxn-fx-boil-displacement";

const cues: ReadonlyArray<[Texture, Sound]> = [
    [Tx.Fx.Countdown.Text3, Sfx.Countdown.Three],
    [Tx.Fx.Countdown.Text2, Sfx.Countdown.Two],
    [Tx.Fx.Countdown.Text1, Sfx.Countdown.One],
];

const tints = [
    0xee5c38,
    0xec822b,
    0xf5cb42,
    0x87df54,
    0x69d6a9,
    0x69b7d6,
    0x6979d6,
    0xad69e4,
    0xf780f1,
];

export function objCaptureCountdown() {
    const spriteObj = Sprite.from(Tx.Fx.Countdown.Text3)
        .anchored(0.5, 0.5)
        .at(960, 540);

    return container(
        spriteObj,
    )
        .mixin(mxnFxBoilDisplacement, { rate: 0.3, scale: 10 })
        .coro(function* (self) {
            const shuffledTints = Rng.shuffle([...tints]);
            for (const [tx, sfx] of cues) {
                sfx.rate(0.95, 1.05).play();
                spriteObj.texture = tx;
                spriteObj.scaled(0.5, 0.5);
                spriteObj.alpha = 1;
                spriteObj.tint = shuffledTints.pop()!;
                yield interpv(spriteObj.scale).factor(factor.sine).to(1, 1).over(800);
                yield interp(spriteObj, "alpha").steps(2).to(0).over(200);
            }
            self.destroy();
        });
}
