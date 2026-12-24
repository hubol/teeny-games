import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { Mzk } from "../../assets/music";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { container } from "../../lib/pixi/container";
import { Jukebox } from "../core/igua-audio";
import { Mouse, sceneStack } from "../globals";
import { scnMain } from "./scn-main";

export function scnEnding() {
    Lvl.Ending();
    Jukebox.play(Mzk.Ending, 0);
    container()
        .coro(function* () {
            yield sleep(5000);
            yield () => !Mouse.isDown;
            yield () => Mouse.isDown;
            sceneStack.replace(scnMain, { useGameplay: false });
        })
        .show();
}
