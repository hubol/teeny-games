import { DisplayObject, Sprite, Texture } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { vequals } from "../../lib/math/vector";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";
import { mxnHubol } from "../mixins/mxn-hubol";
import { mxnMissileTarget } from "../mixins/mxn-missile-target";
import { Search } from "../utils/search";
import { objDefeatStingInstance } from "./obj-defeat-sting";
import { objHubol } from "./obj-hubol";
import { objSpriteShattered } from "./obj-sprite-shattered";

const zero = vnew();

export namespace WhoreVariant {
    interface Model {
        txs: Texture[];
        health: Integer;
    }

    export const manifest = {
        common: {
            txs: Tx.Characters.Whore.split({ count: 2 }),
            health: 3,
        },
        big: {
            txs: Tx.Characters.WhoreLarge.split({ count: 2 }),
            health: 13,
        },
    } satisfies Record<string, Model>;

    export type Id = keyof typeof manifest;
}

const v = vnew();

export function objWhore(id: WhoreVariant.Id, level: Integer, safeObj: DisplayObject) {
    const variant = WhoreVariant.manifest[id];
    const [txDefault, txInjured] = variant.txs;

    const damageSourceObjs = new WeakSet<DisplayObject>();
    let health = variant.health * level;
    let isHoldingHubol = false;
    const hubolStartPosition = vnew();

    const recoilSpeed = vnew();

    const api = {
        get isHoldingHubol() {
            return isHoldingHubol;
        },
    };

    const obj = container(
        Sprite.from(txDefault)
            .anchored(0.5, 1)
            .mixin(mxnFxFlip)
            .step(self => {
                self.texture = recoilSpeed.isZero ? txDefault : txInjured;
            }),
        Sprite.from(Tx.Characters.HubolMini)
            .anchored(0.5, 1)
            .mixin(mxnFxFlip)
            .mixin(mxnHubol, Tx.Characters.HubolMiniSpeak)
            .at(0, -txDefault.height + 6)
            .step(self => self.visible = isHoldingHubol),
    );

    return obj
        .merge({ objWhore: api })
        .scaled(1, 0.5)
        .mixin(mxnMissileTarget)
        .coro(function* (self) {
            self.mxnMissileTarget.takeDamage = (damageObj, impactSpeed, amount) => {
                if (damageSourceObjs.has(damageObj)) {
                    return;
                }

                self.play(Sfx.Damage.rate(0.8, 1.2));

                damageSourceObjs.add(damageObj);
                health -= amount;

                if (health > 0) {
                    recoilSpeed.at(impactSpeed);
                    return;
                }

                if (isHoldingHubol) {
                    mxnHubol.speak("ThankYou", 99);
                    isHoldingHubol = false;
                    objHubol(hubolStartPosition)
                        .at(obj)
                        .show(obj.parent);
                }

                objDefeatStingInstance.request(obj.vcpy());
                objSpriteShattered(txDefault)
                    .at(obj)
                    .pivoted(txDefault.width / 2, txDefault.height)
                    .show(obj.parent);
                obj.destroy();
            };
        })
        .coro(function* (self) {
            const startingPosition = self.vcpy();

            const approachSpeed = 1 + (level - 1) / 5;
            const retreatSpeed = approachSpeed * 1.1;

            yield sleep(200);
            self.scale.y = 1;

            self
                .step(() => {
                    if (!recoilSpeed.isZero) {
                        self.add(recoilSpeed);
                        recoilSpeed.moveTowards(zero, 0.5);
                        return;
                    }

                    if (isHoldingHubol) {
                        v.at(self).add(-320, -220).normalize().scale(Rng.float(retreatSpeed));
                        self.add(v);
                        if (!self.collides(safeObj)) {
                            self.destroy();
                            // TODO ?
                        }
                        return;
                    }

                    const hubolObj = Search.findClosest(self, Instances(objHubol));
                    if (!hubolObj) {
                        return;
                    }

                    self.moveTowards(hubolObj, Rng.float(approachSpeed));
                    if (vequals(self, hubolObj)) {
                        mxnHubol.speak("KidnapStart", 100);
                        hubolStartPosition.at(hubolObj);
                        isHoldingHubol = true;
                        hubolObj.destroy();
                    }
                });
        });
}
