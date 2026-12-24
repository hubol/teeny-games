import { Graphics, Sprite } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { interp } from "../../lib/game-engine/routines/interp";
import { Rng } from "../../lib/math/rng";
import { vdir } from "../../lib/math/vector";
import { vnew } from "../../lib/math/vector-type";
import { CollisionShape } from "../../lib/pixi/collision";
import { container } from "../../lib/pixi/container";
import { range } from "../../lib/range";
import { ZIndex } from "../core/scene/z-index";
import { Mouse, scene } from "../globals";
import { mxnFxFlip } from "../mixins/mxn-fx-flip";
import { mxnMissileTarget } from "../mixins/mxn-missile-target";
import { objMissile } from "./obj-missile";

const v = vnew();

export function objCole() {
    const api = {
        damage: 1,
    };

    return Sprite.from(Tx.Characters.Cole)
        .anchored(0.5, 1)
        .mixin(mxnFxFlip)
        .merge({ objCole: api })
        .coro(function* (coleObj) {
            const floorObj = container()
                .step(self => {
                    if (coleObj.destroyed) {
                        self.destroy();
                    }
                })
                .zIndexed(ZIndex.FloorEntities)
                .show();

            objColeAiming()
                .step(self => {
                    self.at(coleObj);
                    self.rotation = vdir(v.at(Mouse).add(self, -1));
                })
                .show(floorObj);

            Sprite.from(Tx.Cursor)
                .anchored(0.5, 0.5)
                .mixin(mxnFxFlip)
                .step(self => self.at(Mouse))
                .show(floorObj);

            while (true) {
                yield () => !Mouse.isDown;
                yield () => Mouse.isDown;
                // const colonObj = objColon()
                //     .at(0, renderer.height - 76)
                //     .show();
                // yield () => !colonObj.objColon.isActive;
                coleObj.texture = Tx.Characters.ColePleasure;

                // const score = colonObj.objColon.score;
                // const scale = nlerp(1, 2, score / 5);
                // const damage = 1 + score;

                coleObj.play(Sfx.Charge.rate(0.95, 1.05));
                const scale = 1;
                const missileObj = objMissile(api.damage)
                    .at(coleObj)
                    .scaled(scale, scale)
                    .show(coleObj.parent);
                yield interp(coleObj.pivot, "y").to(20).over(200);
                coleObj.play(Sfx.Launch.rate(0.95, 1.05));
                missileObj
                    .objMissile.speed.at(vnew(Mouse).add(coleObj, -1).normalize().scale(8));
                coleObj.texture = Tx.Characters.Cole;
                yield interp(coleObj.pivot, "y").to(0).over(300);
            }
        })
        .track(objCole);
}

function objColeAiming() {
    const width = 900;
    const maskObj = new Graphics().beginFill(0xff0000).drawRect(0, -20, width, 40);
    const arrowsCount = 18;

    return container(
        maskObj,
        ...range(arrowsCount).map(i => objColeAimingArrow().at((i / (arrowsCount - 1)) * width, 0)),
    )
        .masked(maskObj);
}

function objColeAimingArrow() {
    const m0 = Rng.float(1 / 20, 1 / 10) * Rng.intp();
    const b0 = Rng.float(Math.PI * 2);

    const m1 = Rng.float(1 / 20, 1 / 10) * Rng.intp();
    const b1 = Rng.float(Math.PI * 2);

    const spriteObj = Sprite.from(Tx.Arrow);
    const collisionObjs = [
        new Graphics().beginFill(0xff0000).drawCircle(-14, 0, 14),
        new Graphics().beginFill(0xff0000).drawCircle(14, 0, 14),
    ]
        .map(obj => obj.invisible());
    return container(
        spriteObj
            .anchored(0.5, 0.5)
            .scaled(1, Rng.intp()),
        ...collisionObjs,
    )
        .collisionShape(CollisionShape.DisplayObjects, collisionObjs)
        .step(self => {
            spriteObj.tint = self.collidesOne(Instances(mxnMissileTarget)) ? 0xff6e9e : 0x1EAA56;

            if (Rng.float() > 0.9) {
                spriteObj.scale.y *= -1;
            }

            self.pivot.set(
                Math.sin(scene.ticker.ticks * m0 + b0) * 3,
                Math.sin(scene.ticker.ticks * m1 + b1) * 3,
            );

            self.x += 1 + (Math.sin(scene.ticker.ticks) + 1) / 2;
            if (self.x >= 922) {
                self.x -= 944;
            }
        });
}
