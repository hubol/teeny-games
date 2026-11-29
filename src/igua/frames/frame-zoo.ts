import { Graphics, Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { blendColor } from "../../lib/color/blend-color";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { mxnFxBoilDisplacement } from "../mixins/fx/mxn-fx-boil-displacement";
import { objZooMonkey } from "../objects/zoo/obj-zoo-monkey";

export function frameZoo() {
    return [
        container(
            new Graphics()
                .beginFill(0x4978b6)
                .drawRect(0, 0, 1920, 1080),
            Sprite.from(Tx.Zoo.Terrain)
                .tinted(blendColor(0x174613, 0x407727, Rng.float()))
                .anchored(0, 1)
                .at(0, 1080),
        )
            .zIndexed(-2),
        objZooMonkey(0xb0b0b0, 50)
            .at(1400, 20),
        objZooMonkey(0xffffff, 100)
            .at(1600, 0),
        Sprite.from(Tx.Zoo.Title)
            .anchored(0.5, 1)
            .at(1920 / 2, 1080 - 20)
            .mixin(mxnFxBoilDisplacement, { rate: 0.2, scale: 4 }),
    ];
}
