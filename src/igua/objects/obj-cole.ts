import { Graphics, Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Rng } from "../../lib/math/rng";
import { vdir } from "../../lib/math/vector";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { range } from "../../lib/range";
import { ZIndex } from "../core/scene/z-index";
import { Mouse, scene } from "../globals";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";

const v = vnew();

export function objCole() {
    return Sprite.from(Tx.Characters.Cole)
        .anchored(0.5, 1)
        .mixin(mxnFxFlip)
        .coro(function* (coleObj) {
            const floorObj = container()
                .step(self => {
                    if (coleObj.destroyed) {
                        self.destroy();
                    }
                })
                .zIndexed(ZIndex.FloorEntities)
                .show();

            objColeAiming()
                .step(self => {
                    self.at(coleObj);
                    self.rotation = vdir(v.at(Mouse).add(self, -1));
                })
                .show(floorObj);

            Sprite.from(Tx.Cursor)
                .anchored(0.5, 0.5)
                .mixin(mxnFxFlip)
                .step(self => self.at(Mouse))
                .show(floorObj);
        });
}

function objColeAiming() {
    const width = 900;
    const maskObj = new Graphics().beginFill(0xff0000).drawRect(0, -20, width, 40);
    const arrowsCount = 18;

    return container(
        maskObj,
        ...range(arrowsCount).map(i => objColeAimingArrow().at((i / (arrowsCount - 1)) * width, 0)),
    )
        .masked(maskObj);
}

function objColeAimingArrow() {
    const m0 = Rng.float(1 / 20, 1 / 10) * Rng.intp();
    const b0 = Rng.float(Math.PI * 2);

    const m1 = Rng.float(1 / 20, 1 / 10) * Rng.intp();
    const b1 = Rng.float(Math.PI * 2);

    const spriteObj = Sprite.from(Tx.Arrow);
    return container(
        spriteObj
            .anchored(0.5, 0.5)
            .scaled(1, Rng.intp()),
    )
        .step(self => {
            if (Rng.float() > 0.9) {
                spriteObj.scale.y *= -1;
            }

            self.pivot.set(
                Math.sin(scene.ticker.ticks * m0 + b0) * 3,
                Math.sin(scene.ticker.ticks * m1 + b1) * 3,
            );

            self.x += 1 + (Math.sin(scene.ticker.ticks) + 1) / 2;
            if (self.x >= 922) {
                self.x -= 944;
            }
        });
}
