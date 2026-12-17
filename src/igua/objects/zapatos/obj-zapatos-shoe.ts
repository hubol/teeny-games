import { Sprite, Texture } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { factor, interp } from "../../../lib/game-engine/routines/interp";
import { sleep } from "../../../lib/game-engine/routines/sleep";
import { PseudoRng, Rng } from "../../../lib/math/rng";
import { Vector, vnew } from "../../../lib/math/vector-type";
import { AdjustColor } from "../../../lib/pixi/adjust-color";
import { container } from "../../../lib/pixi/container";
import { mxnFxBoilSine } from "../../mixins/fx/mxn-fx-boil-sine";
import { objDevPositioner } from "../dev/obj-dev-positioner";
import { objIndexedSprite } from "../utils/obj-indexed-sprite";

const facingRightTxs = [Tx.Zapatos.Shoes.V4, Tx.Zapatos.Shoes.V5];

const parachutePositions = (() => {
    const map = new Map<Texture, Vector>();
    map.set(Tx.Zapatos.Shoes.V0, vnew(226, 66));
    map.set(Tx.Zapatos.Shoes.V10, vnew(205, 101));
    map.set(Tx.Zapatos.Shoes.V1, vnew(223, 77));
    map.set(Tx.Zapatos.Shoes.V2, vnew(243, 67));
    map.set(Tx.Zapatos.Shoes.V3, vnew(254, 37));
    map.set(Tx.Zapatos.Shoes.V4, vnew(95, 57));
    map.set(Tx.Zapatos.Shoes.V5, vnew(143, 43));
    map.set(Tx.Zapatos.Shoes.V6, vnew(282, 38));
    map.set(Tx.Zapatos.Shoes.V7, vnew(321, 84));
    map.set(Tx.Zapatos.Shoes.V8, vnew(199, 57));
    map.set(Tx.Zapatos.Shoes.V9, vnew(222, 46));
    return map;
})();

const shoeConfigs = Object.values(Tx.Zapatos.Shoes)
    .map(tx => ({
        isFacingRight: facingRightTxs.includes(tx),
        txs: tx.split({ count: 3 }),
        parachutePosition: parachutePositions.get(tx) ?? vnew(),
    }));

const prng = new PseudoRng();

const txsParachute = Tx.Zapatos.ParachuteAnimated.split({ width: 348 });
const parachuteFaceTxs = Tx.Zapatos.ParachuteFace.split({ width: 238 });

export function objZapatosShoe(rng = prng) {
    const config = rng.item(shoeConfigs);
    const [txPrimary, txSecondary, txFace] = config.txs;
    const txParachuteFace = rng.bool() ? Texture.EMPTY : Rng.item(parachuteFaceTxs);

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

    const parachuteFaceObj = Sprite.from(txParachuteFace);
    return container(
        container(
            container(
                objIndexedSprite(txsParachute)
                    .scaled(rng.intp(), 1.25)
                    .anchored(0.5, 1)
                    .coro(function* (self) {
                        yield interp(self.scale, "y").factor(factor.sine).to(1).over(Rng.float(6000, 8000));
                    })
                    .coro(function* (self) {
                        while (true) {
                            yield sleep(Rng.int(300, 500));
                            const previousTextureIndex = self.textureIndex;
                            self.textureIndex = Rng.int(txsParachute.length);
                            if (self.textureIndex !== previousTextureIndex) {
                                parachuteFaceObj.pivot.at(Rng.int(-5, 5), Rng.int(-5, 5));
                            }
                        }
                    }),
                parachuteFaceObj
                    .at(-115, -395),
            )
                .add(config.parachutePosition),
            Sprite.from(txPrimary)
                .tinted(primaryTint),
            Sprite.from(txSecondary)
                .tinted(secondaryTint),
        )
            .pivoted(txPrimary.width / 2, txPrimary.height / 2)
            .scaled(scaleX, 1),
    )
        .mixin(mxnFxBoilSine, "pivot", 8);
}

objZapatosShoe.objDevPositioner = function objZapatosShoeDevPositioner () {
    return objDevPositioner(
        Object.values(Tx.Zapatos.Shoes),
        (tx) => tx.split({ count: 3 })[0],
        parachutePositions,
    );
};
