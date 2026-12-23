import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { Rng } from "../../lib/math/rng";
import { mxnMissileTarget } from "../mixins/mxn-missile-target";
import { Search } from "../utils/search";
import { objCole } from "./obj-cole";
import { objSpriteShattered } from "./obj-sprite-shattered";

export function objJLube() {
    return Sprite.from(Tx.JLube)
        .pivoted(18, 78)
        .mixin(mxnMissileTarget)
        .coro(function* (self) {
            self.mxnMissileTarget.takeDamage = () => {
                objSpriteShattered(self.texture)
                    .at(self)
                    .pivoted(self.pivot)
                    .show(self.parent);
                self.destroy();
            };
        })
        .step(self => {
            const coleObj = Search.findClosest(self, Instances(objCole));
            if (!coleObj) {
                return;
            }

            self.moveTowards(coleObj, Rng.float());
            if (self.collides(coleObj)) {
                coleObj.objCole.damage += 1;
                objSpriteShattered(self.texture, -0.5)
                    .at(self)
                    .pivoted(self.pivot)
                    .show(self.parent);
                self.destroy();
            }
        });
}
