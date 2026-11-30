import { Graphics, ILineStyleOptions, LINE_CAP, Sprite } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { container } from "../../../lib/pixi/container";
import { mxnFxBoilDisplacement } from "../../mixins/fx/mxn-fx-boil-displacement";
import { mxnFxBoilSine } from "../../mixins/fx/mxn-fx-boil-sine";

export function objZooSun() {
    const options: ILineStyleOptions = { cap: LINE_CAP.ROUND, width: 14, color: 0xFFE251 };
    const radius = 128;

    return container(
        new Graphics()
            .beginFill(0xFFE251)
            .drawCircle(0, 0, radius)
            .mixin(mxnFxBoilDisplacement, { rate: 0.067, scale: 20 }),
        // Sprite.from(Tx.Zoo.SunFace)
        //     .at(10, 30)
        //     .anchored(0.5, 0.5)
        //     .mixin(mxnFxBoilSine, "pivot", 3),
        new Graphics()
            .coro(function* (self) {
                self.clear().lineStyle(options);
                const count = 16;
                for (let i = 0; i < count; i++) {
                    const r = i * Math.PI * 2 / count;
                    const nx = Math.sin(r);
                    const ny = Math.cos(r);

                    let start = radius + 32;
                    let end = radius + 70;

                    for (let j = 0; j < (i % 2) + 1; j++) {
                        self
                            .moveTo(nx * start, ny * start)
                            .lineTo(nx * end, ny * end);
                        start += end - 118;
                        end += end - 118;
                    }
                }
            })
            .step(self => {
                self.angle += 0.1;
            }),
    );
}
