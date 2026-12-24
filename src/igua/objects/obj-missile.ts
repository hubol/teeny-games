import { Instances } from "../../lib/game-engine/instances";
import { Integer } from "../../lib/math/number-alias-types";
import { distance } from "../../lib/math/vector";
import { vnew } from "../../lib/math/vector-type";
import { renderer } from "../current-pixi-renderer";
import { mxnMissileTarget } from "../mixins/mxn-missile-target";
import { objCharacterMissile } from "./characters/obj-character-missile";

const centerPosition = vnew(renderer.width / 2, renderer.height / 2);

export function objMissile(damage: Integer) {
    const api = {
        speed: vnew(),
    };

    return objCharacterMissile()
        .pivoted(12, 24)
        .merge({ objMissile: api })
        .step(self => {
            if (api.speed.isZero) {
                return;
            }

            for (const targetObj of self.collidesAll(Instances(mxnMissileTarget))) {
                targetObj.mxnMissileTarget.takeDamage(self, api.speed, damage);
            }

            self.add(api.speed);

            if (distance(self, centerPosition) > 900) {
                self.destroy();
            }
        })
        .track(objMissile);
}
