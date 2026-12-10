import { scene } from "../globals";
import { objZapatosShoe } from "../objects/zapatos/obj-zapatos-shoe";

export function scnDevPositioner() {
    scene.style.backgroundTint = 0x808080;

    objZapatosShoe.objDevPositioner()
        .at(100, 100)
        .show();
}
