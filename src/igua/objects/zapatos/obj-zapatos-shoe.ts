import { Sprite } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { factor, interp } from "../../../lib/game-engine/routines/interp";
import { sleep } from "../../../lib/game-engine/routines/sleep";
import { PseudoRng, Rng } from "../../../lib/math/rng";
import { AdjustColor } from "../../../lib/pixi/adjust-color";
import { container } from "../../../lib/pixi/container";
import { mxnFxBoilSine } from "../../mixins/fx/mxn-fx-boil-sine";

const facingRightTxs = [Tx.Zapatos.Shoes.V4, Tx.Zapatos.Shoes.V5];

const shoeTxs = Object.values(Tx.Zapatos.Shoes)
    .map(tx => ({ isFacingRight: facingRightTxs.includes(tx), txs: tx.split({ count: 3 }) }));

const prng = new PseudoRng();

export function objZapatosShoe(rng = prng) {
    const { isFacingRight, txs } = rng.item(shoeTxs);
    const [txPrimary, txSecondary, txFace] = txs;

    const primaryTint = AdjustColor
        .hsv(rng.float(360), rng.float(30, 90), rng.float(90, 100))
        .toPixi();

    const secondaryTint = AdjustColor.pixi(primaryTint)
        .saturate(0.1)
        .darken(0.3)
        .toPixi();

    // const secondaryTint = AdjustColor
    //     .hsv(rng.float(360), rng.float(20, 60), rng.float(20, 60))
    //     .toPixi();

    // const scaleX = isFacingRight ? 1 : -1;
    const scaleX = 1;

    return container(
        Sprite.from(Tx.Zapatos.Parachute)
            .at(0, 15)
            .scaled(rng.intp(), 1.25)
            .anchored(0.5, 1)
            .coro(function* (self) {
                yield interp(self.scale, "y").factor(factor.sine).to(1).over(Rng.float(6000, 8000));
            }),
        container(
            Sprite.from(txPrimary)
                .tinted(primaryTint),
            Sprite.from(txSecondary)
                .tinted(secondaryTint),
            // Sprite.from(txFace)
            //     .mixin(mxnFxBoilSine, "pivot", 4),
        )
            .pivoted(txPrimary.width / 2, txPrimary.height / 2)
            .scaled(scaleX, 1),
    )
        .mixin(mxnFxBoilSine, "pivot", 8);
}
