import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { renderer } from "../current-pixi-renderer";
import { scene } from "../globals";
import { objCole } from "../objects/obj-cole";
import { objHubol } from "../objects/obj-hubol";
import { objWhore, WhoreVariant } from "../objects/obj-whore";
import { Search } from "../utils/search";

export function scnMain() {
    const lvl = Lvl.Main();

    objCole()
        .at(lvl.ColeMarker)
        .show(scene.gameplayStage);

    Search.findMarkers(0xffff00)
        .forEach(position => objHubol().at(position).show(scene.gameplayStage));

    container()
        .coro(function* () {
            const generator = createWhoreGenerator();
            while (true) {
                const next = generator.next();
                if (next.done) {
                    return;
                }

                const command = next.value;

                const v = Rng.vunit().scale(renderer.width / 2, renderer.height / 2);
                objWhore(command.spawn)
                    .at(renderer.width / 2, renderer.height / 2)
                    .add(v)
                    .show(scene.gameplayStage);
                yield sleep(command.sleepMs);
            }
        })
        .show();
}

function* createWhoreGenerator(): Generator<SpawnCommand> {
    const variantIdGenerator = createWhoreVariantIdGenerator();

    function getVariantId(): WhoreVariant.Id {
        const next = variantIdGenerator.next();
        return next.done ? "common" : next.value;
    }

    for (let sleepMs = 2000; sleepMs >= 400; sleepMs -= 66) {
        yield { sleepMs, spawn: getVariantId() };
    }
    for (let sleepMs = 400;; sleepMs -= 5) {
        yield { sleepMs: Math.max(200, sleepMs), spawn: getVariantId() };
    }
}

function* createWhoreVariantIdGenerator(): Generator<WhoreVariant.Id> {
    for (let i = 0;; i++) {
        yield i % 16 === 15 ? "big" : "common";
    }
}

interface SpawnCommand {
    sleepMs: Integer;
    spawn: WhoreVariant.Id;
}
