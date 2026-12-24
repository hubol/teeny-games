import { Sprite } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { Rng } from "../../lib/math/rng";
import { mxnHubol } from "../mixins/mxn-hubol";
import { mxnMissileTarget } from "../mixins/mxn-missile-target";
import { Search } from "../utils/search";
import { objCole } from "./obj-cole";
import { objDefeatStingInstance } from "./obj-defeat-sting";
import { objMissile } from "./obj-missile";
import { objSpriteShattered } from "./obj-sprite-shattered";

export function objJLube() {
    return Sprite.from(Tx.JLube)
        .pivoted(18, 78)
        .mixin(mxnMissileTarget)
        .coro(function* (self) {
            self.mxnMissileTarget.takeDamage = () => {
                mxnHubol.speak(Rng.choose("JlubeWarn0", "JlubeWarn1"), 2);
                objDefeatStingInstance.request(self.vcpy());
                objSpriteShattered(self.texture)
                    .at(self)
                    .pivoted(self.pivot)
                    .show(self.parent);
                self.destroy();
            };
        })
        .coro(function* () {
            yield () => !mxnHubol.isSpeaking();
            if (Rng.bool() || Instances(objCole)[0]?.objCole?.damage === 1) {
                mxnHubol.speak("JlubeInfo", 1);
            }
        })
        .step(self => {
            const coleObj = Search.findClosest(self, Instances(objCole));
            if (!coleObj || coleObj.collidesOne(Instances(objMissile))) {
                return;
            }

            self.moveTowards(coleObj, Rng.float());
            if (self.collides(coleObj)) {
                self.play(Sfx.PowerUp.rate(0.9, 1.1));
                coleObj.objCole.damage += 1;
                objSpriteShattered(self.texture, -0.5)
                    .at(self)
                    .pivoted(self.pivot)
                    .show(self.parent);
                self.destroy();
            }
        });
}
