import { Graphics } from "pixi.js";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { vdeg } from "../../lib/math/angle";
import { cyclic, nlerp } from "../../lib/math/number";
import { PseudoRng, Rng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { AdjustColor } from "../../lib/pixi/adjust-color";
import { container } from "../../lib/pixi/container";
import { range } from "../../lib/range";
import { FrameConsts } from "../frame-consts";
import { scene } from "../globals";
import { objZapatosFootsteps } from "../objects/zapatos/obj-zapatos-footsteps";
import { objZapatosShoe } from "../objects/zapatos/obj-zapatos-shoe";

export function frameZapatos(rng: PseudoRng) {
    const count = 15;
    const s = 0.8;
    return [
        container(
            new Graphics()
                .beginFill(0x13103a)
                .drawRect(0, 0, 1920, 1080),
        )
            .coro(function* (self) {
                while (true) {
                    objZapatosFootsteps()
                        .show(self);
                    yield sleep(Rng.float(1000, 2000));
                }
            })
            .zIndexed(-2),
        container()
            .coro(function* (self) {
                while (true) {
                    for (let i = 0; i < 2; i++) {
                        const dx = Rng.float(200, 400);
                        const ddx = Rng.float(-0.1, 0.1);
                        objZapatosShoe(rng)
                            .at(i === 0 ? dx : FrameConsts.width - dx, -200)
                            .step(self => {
                                self.x += ddx;
                                self.y += 3;
                                if (self.y >= FrameConsts.height + 500) {
                                    self.destroy();
                                }
                            })
                            .show(self);
                        yield sleep(5000);
                    }
                }
            }),
        // container(
        //     ...range(count)
        //         .map(i => {
        //             return vnew(1920 / 2, 1080 / 2)
        //                 .add(vdeg(360 / count * i).scale(1920 * 0.425, 1080 * 0.425));
        //         })
        //         .map(pos =>
        //             objZapatosShoe(rng)
        //                 .scaled(pos.x < 1920 / 2 ? -s : s, s)
        //                 .step(self => {
        //                     const angle = Math.sin(
        //                         pos.x * 3 + pos.y + (pos.y % 32) / 320 * scene.ticker.ticks
        //                             + scene.ticker.ticks / 20,
        //                     ) * 6;
        //                     return self.angle = angle;
        //                 })
        //                 .at(pos)
        //         )
        //         .sort((a, b) => a.y - b.y),
        // ),
    ];
}
