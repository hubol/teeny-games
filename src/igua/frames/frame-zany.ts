import { Graphics } from "pixi.js";
import { PseudoRng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { objZanyWave } from "../objects/zany/obj-zany-wave";

export function frameZany(rng: PseudoRng) {
    const tints = rng.shuffle([
        0x00ffff,
        0xff00ff,
        0xffff00,
        0x000000,
    ]);

    return [
        container(
            new Graphics().beginFill(0xffffff).drawRect(0, 0, 1920, 1080),
            ...[100, 300, 500, 900]
                .map((y, i) =>
                    objZanyWave(rng)
                        .tinted(tints[i])
                        .at(0, y)
                ),
        )
            .zIndexed(-5),
    ];
}
