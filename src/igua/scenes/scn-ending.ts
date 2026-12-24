import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { Mzk } from "../../assets/music";
import { container } from "../../lib/pixi/container";
import { Jukebox } from "../core/igua-audio";
import { Mouse, sceneStack } from "../globals";
import { scnMain } from "./scn-main";

export function scnEnding() {
    Lvl.Ending();
    Jukebox.play(Mzk.Ending);
    container()
        .coro(function* () {
            yield () => !Mouse.isDown;
            yield () => Mouse.isDown;
            sceneStack.replace(scnMain, { useGameplay: false });
        })
        .show();
}
