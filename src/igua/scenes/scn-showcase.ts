import { Sprite } from "pixi.js";
import { Tx } from "../../assets/textures";
import { Instances } from "../../lib/game-engine/instances";
import { approachLinear } from "../../lib/math/number";
import { container } from "../../lib/pixi/container";
import { PhotoboothFs } from "../fs/photobooth-fs";
import { objFigurePhoto } from "../objects/obj-figure-photo";

export function scnShowcase() {
    container()
        .coro(function* (self) {
            while (true) {
                const photos = PhotoboothFs.readPhotos().reverse();
                const photoObjs = [...Instances(objFigurePhoto)];
                for (const photo of photos) {
                    if (photoObjs.find(obj => obj.objFigurePhoto.data?.dataUrl === photo.dataUrl)) {
                        continue;
                    }

                    const obj = objFramedPhoto(photo)
                        .at(0, (self.children.last?.y ?? 0) - 640)
                        .show(self);
                }
                yield PhotoboothFs.onPhotosChanged();
            }
        })
        .step(self => {
            if (self.children.length === 0 || self.children.last.y >= 0) {
                return;
            }

            const prev = self.children.last.y;
            self.children.last.y = approachLinear(self.children.last.y, 0, 10);
            const delta = self.children.last.y - prev;

            for (let i = 0; i < self.children.length - 1; i++) {
                self.children[i].y += delta;
            }
        })
        .show();
}

function objFramedPhoto(data: PhotoboothFs.Photo) {
    const margin = 70;
    const scale = (1080 - (margin * 2)) / 1920;

    return container(
        Sprite.from(Tx.Showcase.Frame),
        objFigurePhoto({ kind: "fs", data, roundedEdges: true })
            .at(margin, 56)
            .scaled(scale, scale),
    )
        .step(self => {
            if (self.y >= 1920) {
                self.destroy();
            }
        });
}
