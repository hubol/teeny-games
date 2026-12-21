import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { container } from "../../lib/pixi/container";
import { ZIndex } from "../core/scene/z-index";
import { renderer } from "../current-pixi-renderer";
import { objCole } from "../objects/obj-cole";
import { objHubol } from "../objects/obj-hubol";
import { Search } from "../utils/search";

export function scnMain() {
    Lvl.Main();

    const gameplayObj = container()
        .autoSorted()
        .step(self => {
            for (const child of [...self.children]) {
                child.zIndex = child.y;
            }
        })
        .zIndexed(ZIndex.GameplayEntities)
        .show();

    objCole()
        .at(renderer.width / 2, renderer.height / 2)
        .show(gameplayObj);

    Search.findMarkers(0xffff00)
        .forEach(position => objHubol().at(position).show(gameplayObj));
}
