import { Graphics, Texture } from "pixi.js";
import { interp } from "../../lib/game-engine/routines/interp";
import { sleepf } from "../../lib/game-engine/routines/sleep";
import { UserMediaTexture } from "../../lib/game-engine/user-media-texture";
import { container } from "../../lib/pixi/container";
import { TextureProcessing } from "../../lib/pixi/texture-processing";
import { Null } from "../../lib/types/null";
import { PhotoboothFs } from "../fs/photobooth-fs";
import { Key, scene } from "../globals";
import { objCaptureCountdown } from "../objects/obj-capture-countdown";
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
        .coro(function* () {
            while (true) {
                yield () => Boolean(Key.justWentDown("Space") && textureRef.texture);
                const countdownObj = objCaptureCountdown()
                    .show();
                yield () => countdownObj.destroyed;
                const flashObj = new Graphics().beginFill(0xffffff).drawRect(0, 0, 1920, 1080).show();
                yield sleepf(1);
                const dataUrl = TextureProcessing.toDataUrl(textureRef.texture!, "image/jpeg", 0.8);
                PhotoboothFs.writePhoto({ dataUrl, theme: "Zoo" });
                yield interp(flashObj, "alpha").to(0).over(2000);
                flashObj.destroy();
            }
        })
        .show();

    objFigurePhoto({ kind: "capture", textureRef, theme: "Zoo", roundedEdges: false })
        .show();
}
