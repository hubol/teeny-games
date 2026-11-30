import { Graphics, Sprite, TilingSprite } from "pixi.js";
import { NoAtlasTx } from "../../assets/no-atlas-textures";
import { Tx } from "../../assets/textures";
import { blendColor } from "../../lib/color/blend-color";
import { factor, interp, interpv } from "../../lib/game-engine/routines/interp";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { scene } from "../globals";
import { mxnFxBoilDisplacement } from "../mixins/fx/mxn-fx-boil-displacement";
import { objZooGiraffe } from "../objects/zoo/obj-zoo-giraffe";
import { objZooMonkey } from "../objects/zoo/obj-zoo-monkey";
import { objZooSun } from "../objects/zoo/obj-zoo-sun";

export function frameZoo() {
    const terrainTint = 0x1FD3A3;
    return [
        container(
            new Graphics()
                .beginFill(0xA384FF)
                .drawRect(0, 0, 1920, 1080),
            new TilingSprite(NoAtlasTx.Zoo.Clouds, 1920, 256)
                .at(0, 96)
                .scaled(2, 1)
                .step(self => self.tilePosition.x += 0.5),
            new TilingSprite(NoAtlasTx.Zoo.Clouds, 1920, 256)
                .at(0, 512)
                .coro(function* (self) {
                    self.alpha = 0.5;
                    self.tilePosition.x += 512;
                    self.step(self => self.tilePosition.x += 0.6);
                }),
            Sprite.from(Tx.Zoo.Terrain)
                .tinted(terrainTint)
                .anchored(0, 1)
                .at(0, 1080),
        )
            .zIndexed(-2),
        Sprite.from(Tx.Zoo.Tree)
            .anchored(1, 0)
            .at(1920, 0),
        Sprite.from(Tx.Zoo.Vines)
            .anchored(1, 0)
            .at(1920, 0)
            .mixin(mxnFxBoilDisplacement),
        objZooMonkey(0xb0b0b0, 50)
            .at(1300, 20),
        objZooMonkey(0xffffff, 100)
            .at(1550, 0),
        objZooGiraffe()
            .at(-10, 1180)
            .angled(10)
            .step(self => self.y = 1280 + Math.sin(scene.ticker.ticks / 25) * 10),
        // .coro(function* (self) {
        //     while (true) {
        //         yield interpv(self).to(400, 1280).over(3000);
        //         yield sleep(1000);
        //         self.scale.x = -1;
        //         yield sleep(1000);
        //         yield interpv(self).to(-10, 1180).over(3000);
        //         yield sleep(1000);
        //         self.scale.x = 1;
        //         yield sleep(1000);
        //     }
        // }),
        objGrass()
            .at(550, 1050),
        objGrass()
            .at(450, 1090),
        objGrass()
            .at(1350, 1050),
        objGrass()
            .at(1650, 1090),
        objGrass()
            .at(40, 1090)
            .scaled(-1, 1),
        Sprite.from(Tx.Zoo.Title)
            .anchored(0.5, 1)
            .at(1920 / 2, 1080 - 28)
            .mixin(mxnFxBoilDisplacement, { rate: 0.2, scale: 4 }),
        objZooSun()
            .at(30, 30),
        // Sprite.from(Tx.Zoo.Clouds)
        //     .anchored(0.5, 0.5)
        //     .scaled(3, 3)
        //     .at(960, 1080)
        //     .step(self => self.angle += 1),
    ];

    function objGrass() {
        return Sprite.from(Tx.Zoo.Grass)
            .anchored(0.5, 1)
            .tinted(terrainTint)
            .coro(function* (self) {
                self.angle = Rng.int(-3, 3);
                while (true) {
                    yield interp(self, "angle").factor(factor.sine).to(Rng.int(-3, 3)).over(Rng.int(500, 1000));
                }
            });
    }
}
