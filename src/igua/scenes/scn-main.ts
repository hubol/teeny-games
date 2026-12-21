import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { ZIndex } from "../core/scene/z-index";
import { renderer } from "../current-pixi-renderer";
import { objCole } from "../objects/obj-cole";
import { objHubol } from "../objects/obj-hubol";
import { objWhore } from "../objects/obj-whore";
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

    container()
        .coro(function* () {
            while (true) {
                const length = Math.sqrt(Math.pow(renderer.width / 2, 2) + Math.pow(renderer.height / 2, 2));
                const v = Rng.vunit().scale(length);
                objWhore()
                    .at(renderer.width / 2, renderer.height / 2)
                    .add(v)
                    .show(gameplayObj);
                yield sleep(2000);
            }
        })
        .show();
}
