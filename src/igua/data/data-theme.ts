import { DisplayObject } from "pixi.js";
import { PseudoRng } from "../../lib/math/rng";
import { frameZapatos } from "../frames/frame-zapatos";
import { frameZoo } from "../frames/frame-zoo";
import { DataLib } from "./data-lib";

export namespace DataTheme {
    interface Model {
        frame: (rng: PseudoRng) => DisplayObject[];
    }

    export const { manifest, getById, ids } = DataLib.create(
        "DataTheme",
        {
            Zoo: {
                frame: frameZoo,
            },
            Zapatos: {
                frame: frameZapatos,
            },
            "__Fallback__": {
                frame: () => [],
            },
        } satisfies Record<string, Model>,
    );

    export type Id = DataLib.Id<typeof manifest>;
}
