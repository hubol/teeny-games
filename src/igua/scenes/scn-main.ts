import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { renderer } from "../current-pixi-renderer";
import { scene } from "../globals";
import { objCole } from "../objects/obj-cole";
import { objHubol } from "../objects/obj-hubol";
import { objWhore } from "../objects/obj-whore";
import { Search } from "../utils/search";

export function scnMain() {
    Lvl.Main();

    objCole()
        .at(renderer.width / 2, renderer.height / 2)
        .show(scene.gameplayStage);

    Search.findMarkers(0xffff00)
        .forEach(position => objHubol().at(position).show(scene.gameplayStage));

    container()
        .coro(function* () {
            for (let i = 0;; i++) {
                const v = Rng.vunit().scale(renderer.width / 2, renderer.height / 2);
                objWhore()
                    .at(renderer.width / 2, renderer.height / 2)
                    .add(v)
                    .show(scene.gameplayStage);
                yield sleep(Math.max(100, 2000 - i * 66));
            }
        })
        .show();
}
