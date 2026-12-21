import { Sprite } from "pixi.js";
import { Tx } from "../../../assets/textures";
import { container } from "../../../lib/pixi/container";
import { objOverlayWarning } from "./obj-overlay-warning";

export function objOverlay() {
    return container(
        Sprite.from(Tx.Overlay.Frame).tinted(0x1E0056),
        objOverlayWarning(),
    );
}

export type ObjOverlay = ReturnType<typeof objOverlay>;
