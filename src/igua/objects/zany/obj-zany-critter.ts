import { Sprite, Texture } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { factor, interp, interpv } from "../../../lib/game-engine/routines/interp";
import { PseudoRng, Rng } from "../../../lib/math/rng";
import { AdjustColor } from "../../../lib/pixi/adjust-color";
import { container } from "../../../lib/pixi/container";
import { MapRgbFilter } from "../../../lib/pixi/filters/map-rgb-filter";
import { mxnFxBoilSine } from "../../mixins/fx/mxn-fx-boil-sine";

interface Layer {
    txs: Texture[];
    fx: "none" | "boil";
}

const txsLayers: Array<Layer> = [
    { txs: Tx.Zany.Torso.split({ width: 500 }), fx: "none" },
    { txs: Tx.Zany.Shirts.split({ width: 500 }), fx: "none" },
    { txs: Tx.Zany.Heads.split({ width: 500 }), fx: "none" },
    { txs: Tx.Zany.Eyes.split({ width: 500 }), fx: "boil" },
    { txs: Tx.Zany.Mouth.split({ width: 500 }), fx: "boil" },
];

export function objZanyCritter(rng: PseudoRng) {
    return container(
        ...txsLayers.map(layer => {
            const obj = Sprite.from(rng.item(layer.txs));
            if (layer.fx === "boil") {
                obj.mixin(mxnFxBoilSine, "position", 4);
            }
            return obj;
        }),
    )
        .filtered(
            new MapRgbFilter(
                AdjustColor.hsv(rng.float(360), 100, 100).toPixi(),
                AdjustColor.hsv(rng.float(360), 100, 100).toPixi(),
                AdjustColor.hsv(rng.float(360), 100, 100).toPixi(),
            ),
        )
        .pivoted(255, 446)
        .coro(function* (self) {
            while (true) {
                yield interpv(self.pivot).factor(factor.sine).translate(0, 10).over(Rng.int(500, 800));
                yield interpv(self.pivot).factor(factor.sine).translate(0, -10).over(Rng.int(500, 800));
            }
        });
}
