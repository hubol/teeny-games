import { DisplayObject, Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { vequals } from "../../lib/math/vector";
import { container } from "../../lib/pixi/container";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";
import { Search } from "../utils/search";
import { objHubol } from "./obj-hubol";

const [txDefault, txInjured] = Tx.Characters.Whore.split({ count: 2 });

export function objWhore() {
    const damageSourceObjs = new WeakSet<DisplayObject>();
    let health = 5;
    let isHoldingHubol = false;
    let injuredFramesCount = -1;

    const api = {
        get isHoldingHubol() {
            return isHoldingHubol;
        },
        takeDamage(damageObj: DisplayObject, amount: Integer) {
            if (damageSourceObjs.has(damageObj)) {
                return;
            }

            damageSourceObjs.add(damageObj);
            health -= amount;

            if (health > 0) {
                injuredFramesCount = 15;
                return;
            }

            if (isHoldingHubol) {
                isHoldingHubol = false;
                objHubol()
                    .at(obj)
                    .show(obj.parent);
            }
            obj.destroy();
        },
    };

    const obj = container(
        Sprite.from(txDefault)
            .anchored(0.5, 1)
            .mixin(mxnFxFlip)
            .step(self => {
                self.texture = injuredFramesCount > 0 ? txInjured : txDefault;
            }),
        Sprite.from(Tx.Characters.HubolMini)
            .anchored(0.5, 1)
            .mixin(mxnFxFlip)
            .at(0, -55)
            .step(self => self.visible = isHoldingHubol),
    );

    return obj
        .merge({ objWhore: api })
        .track(objWhore)
        .scaled(1, 0.5)
        .coro(function* (self) {
            const startingPosition = self.vcpy();

            yield sleep(200);
            self.scale.y = 1;

            self
                .step(() => {
                    if (injuredFramesCount-- > 0) {
                        return;
                    }

                    if (isHoldingHubol) {
                        self.moveTowards(startingPosition, Rng.float());
                        if (vequals(self, startingPosition)) {
                            self.destroy();
                            // TODO ?
                        }
                        return;
                    }

                    const hubolObj = Search.findClosest(self, Instances(objHubol));
                    if (!hubolObj) {
                        return;
                    }

                    self.moveTowards(hubolObj, Rng.float());
                    if (vequals(self, hubolObj)) {
                        isHoldingHubol = true;
                        hubolObj.destroy();
                    }
                });
        });
}
