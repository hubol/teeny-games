import { Texture } from "pixi.js";
import { UserMediaTexture } from "../../lib/game-engine/user-media-texture";
import { container } from "../../lib/pixi/container";
import { TextureProcessing } from "../../lib/pixi/texture-processing";
import { Null } from "../../lib/types/null";
import { PhotoboothFs } from "../fs/photobooth-fs";
import { Key, scene } from "../globals";
import { objFigurePhoto } from "../objects/obj-figure-photo";

export function scnMain() {
    scene.style.backgroundTint = 0x260080;

    const textureRef = { texture: Null<Texture>() };

    UserMediaTexture
        .load()
        .then(tx => {
            textureRef.texture = tx;
        });

    container()
        .step(() => {
            if (Key.justWentDown("Space") && textureRef.texture) {
                const dataUrl = TextureProcessing.toDataUrl(textureRef.texture, "image/jpeg", 0.8);
                PhotoboothFs.writePhoto({ dataUrl, theme: "Zoo" });
            }
        })
        .show();

    objFigurePhoto({ kind: "capture", textureRef, theme: "Zoo", roundedEdges: false })
        .show();
}
