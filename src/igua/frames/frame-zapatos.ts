import { BLEND_MODES, Graphics, Sprite } from "pixi.js";
import { Lvl } from "../../assets/generated/levels/generated-level-data";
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
                .beginFill(0x5b44ad)
                .drawRect(0, 0, 1920, 1080),
            ...Object.values(Lvl.ZapatosGround()),
        )
            .coro(function* (self) {
                while (true) {
                    objZapatosFootsteps()
                        .show(self);
                    yield sleep(Rng.float(800, 1600));
                }
            })
            .zIndexed(-5),
        container(
            Sprite.from(Tx.Zapatos.Background)
                .tinted(0x0d1849),
            ...Object.values(Lvl.ZapatosSky()),
        )
            .zIndexed(-4),
        Sprite.from(Tx.Zapatos.TitleBorder)
            .at(930, 609)
            .mixin(mxnFxBoilDisplacement, { rate: 0.1, scale: 20, mode: "smooth" })
            .coro(function* (self) {
                self.tint = 0xff0000;
                yield () => Boolean(self.filters?.length);
                self.filters![0].blendMode = BLEND_MODES.SUBTRACT;
            }),
        Sprite.from(Tx.Zapatos.Title)
            .at(980, 649),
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
