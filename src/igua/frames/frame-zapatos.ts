import { vdeg } from "../../lib/math/angle";
import { PseudoRng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { range } from "../../lib/range";
import { scene } from "../globals";
import { objZapatosShoe } from "../objects/zapatos/obj-zapatos-shoe";

export function frameZapatos(rng: PseudoRng) {
    const count = 15;
    const s = 0.8;
    return [
        container(
            ...range(count)
                .map(i => {
                    return vnew(1920 / 2, 1080 / 2)
                        .add(vdeg(360 / count * i).scale(1920 * 0.425, 1080 * 0.425));
                })
                .map(pos =>
                    objZapatosShoe(rng)
                        .scaled(pos.x < 1920 / 2 ? -s : s, s)
                        .step(self => {
                            const angle = Math.sin(
                                pos.x * 3 + pos.y + (pos.y % 32) / 320 * scene.ticker.ticks
                                    + scene.ticker.ticks / 20,
                            ) * 6;
                            return self.angle = angle;
                        })
                        .at(pos)
                )
                .sort((a, b) => a.y - b.y),
        ),
    ];
}
