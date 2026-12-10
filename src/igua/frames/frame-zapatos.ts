import { vdeg } from "../../lib/math/angle";
import { vnew } from "../../lib/math/vector-type";
import { range } from "../../lib/range";
import { renderer } from "../current-pixi-renderer";
import { objZapatosShoe } from "../objects/zapatos/obj-zapatos-shoe";

export function frameZapatos() {
    const count = 16;
    return range(count)
        .map(i => {
            return vnew(renderer.width / 2, renderer.height / 2)
                .add(vdeg(360 / count * i).scale(renderer.width * 0.4, renderer.height * 0.4));
        })
        .map(pos =>
            objZapatosShoe()
                .scaled(pos.x < renderer.width / 2 ? -1 : 1, 1)
                .at(pos)
        )
        .sort((a, b) => a.y - b.y);
}
