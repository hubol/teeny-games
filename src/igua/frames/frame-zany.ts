import { Graphics } from "pixi.js";
import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { blendColor } from "../../lib/color/blend-color";
import { PseudoRng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { mxnFxBoilSine } from "../mixins/fx/mxn-fx-boil-sine";
import { objZanyCritter } from "../objects/zany/obj-zany-critter";
import { objZanyWave } from "../objects/zany/obj-zany-wave";

export function frameZany(rng: PseudoRng) {
    const tints = rng.shuffle([
        0x00ffff,
        0xff00ff,
        0xffff00,
        0x000000,
    ]);

    const zanyFrontObjs = Lvl.ZanyFront();
    zanyFrontObjs.LettersGroup.children
        .forEach(obj =>
            obj
                .mixin(mxnFxBoilSine, "pivot", rng.int(5, 15))
                .tinted(rng.color())
        );

    return [
        container(
            new Graphics().beginFill(0xffffff).drawRect(0, 0, 1920, 1080),
            ...[100, 300, 500, 900]
                .map((y, i) =>
                    objZanyWave(rng)
                        .tinted(tints[i])
                        .at(0, y)
                ),
            ...Object.values(Lvl.ZanyBack())
                .map(obj =>
                    obj
                        .angled(rng.int(360))
                        .step(self => self.angle += 1)
                        .tinted(blendColor(rng.color(), 0xffffff, 0.5))
                ),
        )
            .zIndexed(-5),
        objZanyCritter(rng)
            .at(0, 1090)
            .angled(45),
        objZanyCritter(rng)
            .at(1920, 1090)
            .angled(-45),
        objZanyCritter(rng)
            .at(1400, 1090),
        objZanyCritter(rng)
            .at(500, 1220),
        ...Object.values(zanyFrontObjs).filter(obj => !obj.parent),
    ];
}
