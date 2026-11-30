import { Sprite } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { factor, interp } from "../../../lib/game-engine/routines/interp";
import { sleep } from "../../../lib/game-engine/routines/sleep";
import { Rng } from "../../../lib/math/rng";
import { container } from "../../../lib/pixi/container";
import { mxnFxBoilSine } from "../../mixins/fx/mxn-fx-boil-sine";

const [txBody, txEars, txNoggin, txFace] = Tx.Zoo.Giraffe.split({ width: 496 });

export function objZooGiraffe() {
    let pedometer = 0;

    return container(
        Sprite.from(txBody)
            .step(self => {
                // if (pedometer === 0) {
                //     self.texture = txBody;
                // }
                // else {
                //     self.texture = (Math.abs(pedometer) % 128 < 64) ? Tx.Zoo.GiraffeWalk0 : txBody;
                // }
            }),
        container(
            Sprite.from(txEars)
                .mixin(mxnFxBoilSine, "position", 3),
            Sprite.from(txNoggin)
                .mixin(mxnFxBoilSine, "position", 3),
            Sprite.from(txFace)
                .mixin(mxnFxBoilSine, "position", 3),
        )
            .pivoted(386, 159)
            .at(386, 159)
            .coro(function* (self) {
                while (true) {
                    yield sleep(Rng.int(500, 1000));
                    yield interp(self, "angle").factor(factor.sine).to(Rng.int(-40, 5)).over(Rng.int(1000, 2000));
                }
            }),
    )
        .pivoted(198, 1002)
        .coro(function* (self) {
            let previousX = self.x;
            self.step(() => {
                if (self.x === previousX) {
                    pedometer = 0;
                }
                else {
                    pedometer += self.x - previousX;
                }

                previousX = self.x;
            });
        });
}
