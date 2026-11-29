import { AlphaFilter, Graphics, Sprite, SpriteMaskFilter, Texture } from "pixi.js";
import { Tx } from "../../assets/textures";
import { UserMediaTexture } from "../../lib/game-engine/user-media-texture";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { TextureProcessing } from "../../lib/pixi/texture-processing";
import { ZIndex } from "../core/scene/z-index";
import { renderer } from "../current-pixi-renderer";
import { PhotoboothFs } from "../fs/photobooth-fs";
import { Key, scene } from "../globals";
import { mxnFxBoilDisplacement } from "../mixins/fx/mxn-fx-boil-displacement";
import { objZooMonkey } from "../objects/zoo/obj-zoo-monkey";

export function scnMain() {
    const centerPosition = vnew(renderer.width / 2, renderer.height / 2);
    scene.style.backgroundTint = 0x260080;

    const cameraMaskObj = new Graphics()
        .at(centerPosition)
        .show();

    UserMediaTexture
        .load()
        .then(tx => {
            const shape = "round_rect" as "circle" | "round_rect";
            const margin = shape === "circle" ? 20 : 90;
            const height = renderer.height - (margin * 2);
            const scale = height / tx.height;

            const opaqueMediaObj = Sprite.from(tx)
                .at(centerPosition)
                .anchored(0.5, 0.5)
                .scaled(scale, scale)
                .masked(cameraMaskObj)
                .zIndexed(-100)
                .step(() => {
                    if (Key.justWentDown("Space")) {
                        const dataUrl = TextureProcessing.toDataUrl(tx, "image/jpeg", 0.8);
                        PhotoboothFs.writePhoto({ dataUrl, theme: 0 });
                    }
                });

            opaqueMediaObj.show();

            for (const obj of [cameraMaskObj]) {
                obj.beginFill(0xffffff);

                if (shape === "circle") {
                    obj.drawCircle(0, 0, height / 2);
                }
                else {
                    const width = scale * tx.width;
                    obj.drawRoundedRect(-width / 2, -height / 2, width, height, 50);
                }
            }
        });

    const zooObj = container()
        .show();

    objZooMonkey(0xb0b0b0, 50)
        .at(1400, 20)
        .show(zooObj);

    objZooMonkey(0xffffff, 100)
        .at(1600, 0)
        .show(zooObj);

    Sprite.from(Tx.Zoo.Title)
        .anchored(0.5, 1)
        .at(renderer.width / 2, renderer.height - 20)
        .mixin(mxnFxBoilDisplacement, { rate: 0.2, scale: 4 })
        .show(zooObj);
}
