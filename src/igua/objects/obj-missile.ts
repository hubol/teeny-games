import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { Rng } from "../../lib/math/rng";
import { distance } from "../../lib/math/vector";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { renderer } from "../current-pixi-renderer";
import { objWhore } from "./obj-whore";

const [txMissile, txMissileHighlight] = Tx.Missile.split({ count: 2 });

const centerPosition = vnew(renderer.width / 2, renderer.height / 2);

export function objMissile() {
    const api = {
        speed: vnew(),
    };

    let angle = 0;

    return container(
        Sprite.from(txMissile)
            .anchored(0.5, 0.5)
            .at(12, 12)
            .step(self => {
                angle += Math.sign(api.speed.x) * 15;
                self.angle = Math.round(angle / 45) * 45;
            }),
        Sprite.from(txMissileHighlight)
            .step(self => {
                if (Rng.bool()) {
                    self.x = Math.round(Rng.float());
                    self.y = Math.round(Rng.float());
                }
            }),
    )
        .pivoted(12, 24)
        .merge({ objMissile: api })
        .step(self => {
            if (api.speed.isZero) {
                return;
            }

            for (const whoreObj of self.collidesAll(Instances(objWhore))) {
                whoreObj.objWhore.takeDamage(self, 1);
            }

            self.add(api.speed);

            if (distance(self, centerPosition) > 900) {
                self.destroy();
            }
        });
}
