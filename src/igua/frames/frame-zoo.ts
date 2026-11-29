import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { mxnFxBoilDisplacement } from "../mixins/fx/mxn-fx-boil-displacement";
import { objZooMonkey } from "../objects/zoo/obj-zoo-monkey";

export function frameZoo() {
    return [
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
