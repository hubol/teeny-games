import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { interpc } from "../../lib/game-engine/routines/interp";
import { sleepf } from "../../lib/game-engine/routines/sleep";
import { Rng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { Mouse } from "../globals";
import { objCharacterMissile } from "./characters/obj-character-missile";

export function objColon() {
    const api = {
        isActive: true,
        score: 0,
    };

    const missileSpeed = vnew(4, 0);
    const missileObj = objCharacterMissile()
        .step(self => {
            self.add(missileSpeed);
            if (self.y <= -20) {
                self.y = -20;
                missileSpeed.y = 0;
            }
            missileSpeed.y += 0.8;
            if (self.y >= 0) {
                self.y = 0;
                missileSpeed.y = 0;
            }
            if (self.x >= 640) {
                api.isActive = false;
            }
        })
        .coro(function* (self) {
            while (true) {
                yield () => !Mouse.isDown;
                yield () => self.y >= 0 && Mouse.isDown;
                missileSpeed.y = -7;
            }
        })
        .at(-12, 0);

    const prostateObjs = [80, 180, 250, 400, 500]
        .map(x => objProstate().at(x, 20));

    return container(
        Sprite.from(Tx.Anal.Colon),
        ...prostateObjs,
        container(missileObj)
            .at(0, 40),
    )
        .merge({ objColon: api })
        .step(() => {
            for (const prostateObj of missileObj.collidesAll(prostateObjs)) {
                if (missileSpeed.y < 1) {
                    missileSpeed.y = 1;
                }
                if (!prostateObj.objProstate.isStimulated) {
                    prostateObj.objProstate.isStimulated = true;
                    api.score++;
                    missileSpeed.x += 0.5;
                }
            }
        });
}

function objProstate() {
    const api = {
        isStimulated: false,
    };

    return Sprite.from(Tx.Anal.Prostate)
        .coro(function* (self) {
            while (true) {
                self.tint = 0xFF6E9E;
                yield () => api.isStimulated;
                for (let i = -1; i <= 1; i += 2) {
                    self.x += i * 2;
                    yield sleepf(2);
                }
                yield interpc(self, "tint").steps(3).to(0xffffff).over(250);
                yield interpc(self, "tint").steps(3).to(0xFF6E9E).over(250);
            }
        })
        .flipH(Rng.intp())
        .merge({ objProstate: api });
}
