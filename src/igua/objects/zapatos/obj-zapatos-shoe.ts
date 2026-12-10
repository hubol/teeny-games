import { Sprite } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { PseudoRng, Rng } from "../../../lib/math/rng";
import { AdjustColor } from "../../../lib/pixi/adjust-color";
import { container } from "../../../lib/pixi/container";
import { mxnFxBoilSine } from "../../mixins/fx/mxn-fx-boil-sine";

const facingRightTxs = [Tx.Zapatos.Shoes.V4, Tx.Zapatos.Shoes.V5];

const shoeTxs = Object.values(Tx.Zapatos.Shoes)
    .map(tx => ({ isFacingRight: facingRightTxs.includes(tx), txs: tx.split({ count: 3 }) }));

const prng = new PseudoRng();

export function objZapatosShoe(seed = Rng.int(21474836, 2147483647)) {
    prng.seed = seed;
    const { isFacingRight, txs } = prng.item(shoeTxs);
    const [txPrimary, txSecondary, txFace] = txs;

    const primaryTint = AdjustColor
        .hsv(prng.float(360), prng.float(30, 90), prng.float(90, 100))
        .toPixi();

    const secondaryTint = AdjustColor
        .hsv(prng.float(360), prng.float(20, 60), prng.float(20, 60))
        .toPixi();

    const scaleX = isFacingRight ? 1 : -1;

    return container(
        container(
            Sprite.from(txPrimary)
                .tinted(primaryTint),
            Sprite.from(txSecondary)
                .tinted(secondaryTint),
            Sprite.from(txFace)
                .mixin(mxnFxBoilSine, "pivot", 4),
        )
            .pivoted(txPrimary.width / 2, txPrimary.height / 2)
            .scaled(scaleX, 1),
    );
}
