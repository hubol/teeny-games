import { Container, DisplayObject, Graphics } from "pixi.js";
import { vdeg } from "../../lib/math/angle";
import { PseudoRng } from "../../lib/math/rng";
import { frameZany } from "../frames/frame-zany";
import { frameZapatos } from "../frames/frame-zapatos";
import { frameZoo } from "../frames/frame-zoo";
import { DataLib } from "./data-lib";

export namespace DataTheme {
    interface Model {
        frame: (rng: PseudoRng) => DisplayObject[];
        drawPhotoMask: (gfx: Graphics, width: number, height: number) => void;
        transformPhotoObj: (obj: Container) => void;
    }

    export const { manifest, getById, ids } = DataLib.create(
        "DataTheme",
        {
            Zoo: {
                frame: frameZoo,
                drawPhotoMask: (gfx, width, height) => gfx.drawRoundedRect(-width / 2, -height / 2, width, height, 50),
                transformPhotoObj: (obj) => obj.at(960, 540).scaled(0.9, 0.9),
            },
            Zapatos: {
                frame: frameZapatos,
                drawPhotoMask: (gfx, width, height) => gfx.drawEllipse(0, 0, width / 2, height / 2),
                transformPhotoObj: (obj) => obj.at(960, 540).scaled(0.8, 0.8),
            },
            Zany: {
                frame: frameZany,
                drawPhotoMask: drawStarburst,
                transformPhotoObj: (obj) => obj.at(960, 540).scaled(0.8, 0.8),
            },
            "__Fallback__": {
                frame: () => [],
                drawPhotoMask: (gfx, width, height) => gfx.drawRoundedRect(-width / 2, -height / 2, width, height, 50),
                transformPhotoObj: (obj) => obj.at(960, 540),
            },
        } satisfies Record<string, Model>,
    );

    export type Id = DataLib.Id<typeof manifest>;
}

function drawStarburst(gfx: Graphics, width: number, height: number) {
    const count = 64;
    for (let i = 0; i < count; i++) {
        const length = i % 2 === 0 ? 0.8 : 1;
        const v = vdeg(i * (360 / count)).scale(width / 2, height / 2).scale(length);
        gfx[i === 0 ? "moveTo" : "lineTo"](v.x, v.y);
    }

    return gfx;
}
