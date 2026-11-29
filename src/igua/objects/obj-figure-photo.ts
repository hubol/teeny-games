import { BaseTexture, SCALE_MODES, Sprite } from "pixi.js";
import { container } from "../../lib/pixi/container";
import { PhotoboothFs } from "../fs/photobooth-fs";

const f = 0.95;

export function objFigurePhoto(data: PhotoboothFs.Photo) {
    const baseTexture = new BaseTexture(data.dataUrl, { scaleMode: SCALE_MODES.LINEAR });
    const api = {
        data,
    };
    return container()
        .coro(function* (self) {
            yield () => baseTexture.valid;
            const scale = (1080 / baseTexture.width) * f;
            const sprite = Sprite.from(baseTexture)
                .scaled(scale, scale)
                .anchored(0.5, 0.5)
                .at(540, 306)
                .show(self);
        })
        .merge({ objFigurePhoto: api })
        .on("destroyed", () => setTimeout(() => baseTexture.destroy(), 1000))
        .track(objFigurePhoto);
}
