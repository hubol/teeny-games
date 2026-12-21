import { Sprite } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { Rng } from "../../../lib/math/rng";
import { container } from "../../../lib/pixi/container";

const [txMissile, txMissileHighlight] = Tx.Missile.split({ count: 2 });

export function objCharacterMissile() {
    return container(
        Sprite.from(txMissile)
            .anchored(0.5, 0.5)
            .at(12, 12)
            .step(self => {
                self.angle = Math.round(self.parent.x / 30) * 45;
            }),
        Sprite.from(txMissileHighlight)
            .step(self => {
                if (Rng.bool()) {
                    self.x = Math.round(Rng.float());
                    self.y = Math.round(Rng.float());
                }
            }),
    );
}
