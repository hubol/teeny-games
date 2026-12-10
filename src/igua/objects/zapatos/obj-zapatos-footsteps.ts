import { Sprite } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { interp } from "../../../lib/game-engine/routines/interp";
import { sleep } from "../../../lib/game-engine/routines/sleep";
import { Rng } from "../../../lib/math/rng";
import { vdir } from "../../../lib/math/vector";
import { vnew } from "../../../lib/math/vector-type";
import { AdjustColor } from "../../../lib/pixi/adjust-color";
import { container } from "../../../lib/pixi/container";
import { FrameConsts } from "../../frame-consts";

const rng = Rng;

export function objZapatosFootsteps() {
    const tint = AdjustColor.hsv(rng.float(360), rng.float(80, 100), rng.float(50, 80)).toPixi();
    const rotationAdjustMax = rng.float(0.1, 0.3);
    const gaitBonus = Rng.float(40);
    return container()
        .coro(function* (self) {
            const [startPosition, endPosition] = getOutOfBoundsPositions();

            let rotation = vdir(vnew(endPosition).add(startPosition, -1));
            const position = vnew(startPosition);

            for (let i = 0; i < rng.intc(8, 10); i++) {
                for (let s = -1; s <= 1; s += 2) {
                    const effectiveRotation = rotation + s;

                    const obj = Sprite.from(Tx.Zapatos.Footstep)
                        .tinted(tint)
                        .at(position)
                        .add(vdir.inv(effectiveRotation), 40)
                        .show(self);

                    obj.rotation = -rotation;

                    position.add(vdir.inv(rotation), Rng.float(150, 200) + gaitBonus);
                    rotation += Rng.intp() * rotationAdjustMax;

                    yield sleep(Rng.float(300, 500));
                }
            }
            yield interp(self, "alpha").steps(5).to(0).over(3000);
            self.destroy();
        });
}

function getOutOfBoundsPositions() {
    return Rng.shuffle([
        vnew(FrameConsts.width / 2 + Rng.intp() * (FrameConsts.width / 2 + 100), Rng.int(FrameConsts.height)),
        vnew(Rng.int(FrameConsts.width), FrameConsts.height / 2 + Rng.intp() * (FrameConsts.height / 2 + 100)),
    ]);
}
