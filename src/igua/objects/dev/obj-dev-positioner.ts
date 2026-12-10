import { Graphics, Sprite, Texture } from "pixi.js";
import { objText } from "../../../assets/fonts";
import { sleepf } from "../../../lib/game-engine/routines/sleep";
import { cyclic } from "../../../lib/math/number";
import { vequals } from "../../../lib/math/vector";
import { Vector, vnew } from "../../../lib/math/vector-type";
import { container } from "../../../lib/pixi/container";
import { Key } from "../../globals";

export function objDevPositioner(
    txs: Texture[],
    transformTextureFn: (tx: Texture) => Texture,
    currentPositions: Map<Texture, Vector>,
) {
    function toString() {
        return `(() => {
    const map = new Map<Texture, Vector>();
${
            [...currentPositions.entries()]
                .map(([tx, position]) => `map.set(Tx.${tx.id}, vnew(${position.x},${position.y}));`)
                .join("\n")
        }
    return map;
})()`;
    }

    return container()
        .autoSorted()
        .step(() => {
            if (Key.isDown("ControlLeft") && Key.justWentDown("KeyC")) {
                void navigator.clipboard.writeText(toString());
            }
        })
        .coro(function* (self) {
            let index = 0;

            while (true) {
                self.removeAllChildren();

                const tx = txs[index];
                if (!currentPositions.has(tx)) {
                    currentPositions.set(tx, vnew());
                }

                const position = currentPositions.get(tx)!;

                objText.Large("Index " + index)
                    .at(-64, -64)
                    .show(self);

                Sprite.from(transformTextureFn(tx))
                    .show(self);

                const speed = vnew();
                const speedPrevious = vnew(0, 0);
                let heldSpeedStepsCount = 0;

                new Graphics()
                    .lineStyle(1, 0x000000)
                    .drawRect(-1, -1, 3, 3)
                    .step(self => {
                        speed.at(0, 0);

                        if (Key.isDown("ArrowDown")) {
                            speed.y += 1;
                        }
                        if (Key.isDown("ArrowUp")) {
                            speed.y -= 1;
                        }
                        if (Key.isDown("ArrowRight")) {
                            speed.x += 1;
                        }
                        if (Key.isDown("ArrowLeft")) {
                            speed.x -= 1;
                        }

                        if (vequals(speed, speedPrevious)) {
                            heldSpeedStepsCount++;
                            if (heldSpeedStepsCount >= 6) {
                                position.add(speed, Math.ceil(heldSpeedStepsCount / 12));
                            }
                        }
                        else {
                            speedPrevious.at(speed);
                            heldSpeedStepsCount = 0;
                            position.add(speed);
                        }

                        position.vround();
                        self.at(position);
                    })
                    .show(self);

                yield () => Key.justWentDown("PageDown") || Key.justWentDown("PageUp");
                const delta = Key.justWentDown("PageDown") ? -1 : 1;
                index = cyclic(index + delta, 0, txs.length);
                yield sleepf(1);
            }
        });
}
