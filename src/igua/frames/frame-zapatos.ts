import { vdeg } from "../../lib/math/angle";
import { PseudoRng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { range } from "../../lib/range";
import { objZapatosShoe } from "../objects/zapatos/obj-zapatos-shoe";

export function frameZapatos(rng: PseudoRng) {
    const count = 16;
    return range(count)
        .map(i => {
            return vnew(1920 / 2, 1080 / 2)
                .add(vdeg(360 / count * i).scale(1920 * 0.4, 1080 * 0.4));
        })
        .map(pos =>
            objZapatosShoe(rng)
                .scaled(pos.x < 1920 / 2 ? -1 : 1, 1)
                .at(pos)
        )
        .sort((a, b) => a.y - b.y);
}
