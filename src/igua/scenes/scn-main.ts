import { Graphics, Sprite, Texture } from "pixi.js";
import { UserMediaTexture } from "../../lib/game-engine/user-media-texture";
import { vnew } from "../../lib/math/vector-type";
import { TextureProcessing } from "../../lib/pixi/texture-processing";
import { ZIndex } from "../core/scene/z-index";
import { renderer } from "../current-pixi-renderer";
import { PhotoboothFs } from "../fs/photobooth-fs";
import { Key, scene } from "../globals";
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
                    obj.drawRoundedRect(-width / 2, -height / 2, width, height, 150);
                }
            }
        });

    objZooMonkey()
        .at(-50, -50)
        .show();

    objZooMonkey()
        .at(100, 0)
        .show();
}
