import { Graphics, Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { PseudoRng, Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { FrameConsts } from "../frame-consts";
import { mxnFxBoilDisplacement } from "../mixins/fx/mxn-fx-boil-displacement";
import { objZapatosFootsteps } from "../objects/zapatos/obj-zapatos-footsteps";
import { objZapatosShoe } from "../objects/zapatos/obj-zapatos-shoe";

export function frameZapatos(rng: PseudoRng) {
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
                    yield sleep(Rng.float(800, 1600));
                }
            })
            .zIndexed(-2),
        Sprite.from(Tx.Zapatos.Title)
            .tinted(0x9e56bb)
            .at(980, 649)
            .mixin(mxnFxBoilDisplacement, { rate: 0.2, scale: 4 }),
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
    ];
}
