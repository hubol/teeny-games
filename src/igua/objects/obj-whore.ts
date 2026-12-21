import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { Rng } from "../../lib/math/rng";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";
import { Search } from "../utils/search";
import { objHubol } from "./obj-hubol";

const [txDefault, txInjured] = Tx.Characters.Whore.split({ count: 2 });

export function objWhore() {
    return Sprite.from(txDefault)
        .anchored(0.5, 1)
        .mixin(mxnFxFlip)
        .track(objWhore)
        .step(self => {
            const hubolObj = Search.findClosest(self, Instances(objHubol));
            if (!hubolObj) {
                return;
            }

            self.moveTowards(hubolObj, Rng.float());
        });
}
