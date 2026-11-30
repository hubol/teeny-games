import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { approachLinear } from "../../lib/math/number";
import { container } from "../../lib/pixi/container";
import { renderer } from "../current-pixi-renderer";
import { PhotoboothFs } from "../fs/photobooth-fs";
import { scene } from "../globals";
import { objFigurePhoto } from "../objects/obj-figure-photo";

export function scnShowcase() {
    Sprite.from(Tx.Showcase.Film).show();
    const margin = 58;
    const scale = (1080 - (margin * 2)) / 1920;

    container()
        .coro(function* (self) {
            let photos = PhotoboothFs.readPhotos();
            while (true) {
                photos = PhotoboothFs.readPhotos();
                const photoObjs = [...Instances(objFigurePhoto)];
                for (const photo of photos) {
                    if (photoObjs.find(obj => obj.objFigurePhoto.data?.dataUrl === photo.dataUrl)) {
                        continue;
                    }

                    objFigurePhoto({ kind: "fs", data: photo, roundedEdges: true })
                        .scaled(scale, scale)
                        .at(margin, -640)
                        .step(self => {
                            const targetIndex = photos.findIndex(photo =>
                                photo.dataUrl === self.objFigurePhoto.data?.dataUrl
                            );
                            const targetY = targetIndex >= 0 ? (48 + targetIndex * 640) : renderer.height + 500;
                            self.y = approachLinear(self.y, targetY, 10);

                            if (self.y === targetY && targetIndex < 0) {
                                self.destroy();
                            }
                        })
                        .show(self);
                }
                yield PhotoboothFs.onPhotosChanged();
            }
        })
        .show();
}
