import { BaseTexture, DisplayObject, Graphics, SCALE_MODES, Sprite, Texture } from "pixi.js";
import { onPrimitiveMutate } from "../../lib/game-engine/routines/on-primitive-mutate";
import { PseudoRng, Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { DataTheme } from "../data/data-theme";
import { PhotoboothFs } from "../fs/photobooth-fs";

export function objFigurePhoto(args: objFigurePhoto.Args) {
    const api = {
        theme: args.kind === "fs" ? args.data.theme : args.theme,
        data: args.kind === "fs" ? args.data : null,
        seed: (args.kind === "fs" ? args.data.seed : null) ?? Rng.int(21474836, 2147483647),
    };

    const themeId = args.kind === "fs" ? args.data.theme : args.theme;
    const theme = DataTheme.getById(themeId);

    const maskObj = new Graphics().beginFill(0xff0000);
    if (args.roundedEdges) {
        maskObj.drawRoundedRect(0, 0, 1920, 1080, 50);
    }
    else {
        maskObj.drawRect(0, 0, 1920, 1080);
    }

    const prng = new PseudoRng(api.seed);

    return container(...theme.frame(prng), maskObj)
        .autoSorted()
        .masked(maskObj)
        .coro(function* (self) {
            const texture = yield* coroPrepareTexture(self, args);
            const scale = 1920 / texture.width;

            const width = texture.width * scale;
            const height = texture.height * scale;

            const photoObj = theme.transformPhotoObj(container())
                .zIndexed(-1)
                .show(self);

            const maskObj = theme.drawPhotoMask(
                new Graphics()
                    .beginFill(0xff0000),
                width,
                height,
            )
                .show(photoObj);

            const imageObj = Sprite.from(texture)
                .scaled(-scale, scale)
                .anchored(0.5, 0.5)
                .masked(maskObj)
                .show(photoObj);

            // TODO this is ahack
            yield onPrimitiveMutate(() => args.kind);

            if (args.kind === "fs") {
                const texture = yield* coroPrepareTexture(self, args);
                imageObj.texture = texture;
            }
        })
        .merge({ objFigurePhoto: api })
        .track(objFigurePhoto);
}

function* coroPrepareTexture(self: DisplayObject, args: objFigurePhoto.Args) {
    if (args.kind === "fs") {
        const baseTexture = new BaseTexture(args.data.dataUrl, { scaleMode: SCALE_MODES.LINEAR });
        yield () => baseTexture.valid;
        self.on("destroyed", () => setTimeout(() => baseTexture.destroy(), 1000));
        return new Texture(baseTexture);
    }

    yield () => args.textureRef.texture?.valid ?? false;
    return args.textureRef.texture!;
}

export namespace objFigurePhoto {
    export type Args = (Args.FromCapture | Args.FromFs) & Args.Common;

    export namespace Args {
        export interface Common {
            roundedEdges: boolean;
        }

        export interface FromFs {
            kind: "fs";
            data: PhotoboothFs.Photo;
        }

        export interface FromCapture {
            kind: "capture";
            textureRef: { texture: null | Texture };
            theme: DataTheme.Id;
        }
    }

    export type Type = ReturnType<typeof objFigurePhoto>;
}
