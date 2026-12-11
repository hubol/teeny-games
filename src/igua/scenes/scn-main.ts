import { Graphics, Texture } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { UrlParams } from "../../lib/browser/url-params";
import { factor, interp, interpv } from "../../lib/game-engine/routines/interp";
import { sleepf } from "../../lib/game-engine/routines/sleep";
import { UserMediaTexture } from "../../lib/game-engine/user-media-texture";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { TextureProcessing } from "../../lib/pixi/texture-processing";
import { Null } from "../../lib/types/null";
import { DataTheme } from "../data/data-theme";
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

    const defaultThemeId = DataTheme.ids.find(id => id === UrlParams.get("devTheme")) ?? "Zoo";
    const themeIds = Rng.shuffle(DataTheme.ids.filter(id => id !== defaultThemeId));
    themeIds.unshift(defaultThemeId);

    let themeIndex = 0;

    function getNextPhotoArgs(): objFigurePhoto.Args {
        const theme = themeIds[(themeIndex++) % themeIds.length];
        return { kind: "capture", textureRef, theme, roundedEdges: false };
    }

    container()
        .coro(function* () {
            while (true) {
                const args = getNextPhotoArgs();
                const livePhotoObj = objFigurePhoto(args)
                    .show();
                const { theme, seed } = livePhotoObj.objFigurePhoto;

                yield () => Boolean(Key.justWentDown("Space") && textureRef.texture);
                const countdownObj = objCaptureCountdown()
                    .show();
                yield () => countdownObj.destroyed;
                Sfx.Capture.Flash.rate(0.95, 1.05).play();
                const flashObj = new Graphics()
                    .beginFill(0xffffff)
                    .drawRect(0, 0, 1920, 1080)
                    .zIndexed(999)
                    .show();
                yield sleepf(1);
                const dataUrl = TextureProcessing.toDataUrl(textureRef.texture!, "image/jpeg", 0.8);
                const data: PhotoboothFs.Photo = { dataUrl, theme, seed };
                PhotoboothFs.writePhoto(data);

                args.kind = "fs";
                // @ts-expect-error
                args.data = data;

                livePhotoObj
                    .pivoted(960, 540)
                    .at(960, 540)
                    .scaled(0.9, 0.9);

                yield interp(flashObj, "alpha").to(0).over(2000);
                flashObj.destroy();

                Sfx.Capture.Evaporate.rate(0.95, 1.05).play();
                livePhotoObj.step(self => self.angle += 4);
                yield interpv(livePhotoObj.scale)
                    .factor(factor.sine)
                    .to(0, 0)
                    .over(2000);
                livePhotoObj.destroy();
            }
        })
        .show();
}
