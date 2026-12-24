import { Lvl } from "../../assets/generated/levels/generated-level-data";
import { sleep } from "../../lib/game-engine/routines/sleep";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { container } from "../../lib/pixi/container";
import { renderer } from "../current-pixi-renderer";
import { scene } from "../globals";
import { mxnHubol } from "../mixins/mxn-hubol";
import { objCole } from "../objects/obj-cole";
import { objHubol } from "../objects/obj-hubol";
import { objJLube } from "../objects/obj-j-lube";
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
            yield sleep(1000);
            yield mxnHubol.speak("Intro", 10);

            container()
                .coro(function* () {
                    yield sleep(250);
                    yield mxnHubol.speak("HereTheyCome", 10);
                    yield sleep(1000);
                    yield mxnHubol.speak("Remember", 10);

                    while (true) {
                        const messageIds = Rng.shuffle(
                            new Array<mxnHubol.MessageId>("Vamp0", "Vamp1", "Vamp2", "Vamp3", "Vamp4"),
                        );
                        for (const messageId of messageIds) {
                            yield sleep(Rng.int(4000, 8000));
                            yield mxnHubol.speak(messageId, 2);
                        }
                    }
                })
                .show();

            const generator = createSpawnCommandGenerator();
            while (true) {
                const next = generator.next();
                if (next.done) {
                    return;
                }

                const { sleepMs, spawn } = next.value;

                const v = Rng
                    .vunit()
                    .scale(renderer.width / 2, renderer.height / 2)
                    .add(renderer.width / 2, renderer.height / 2);

                if (spawn.kind === "j_lube") {
                    if (Rng.bool()) {
                        mxnHubol.speak("JlubeInfo", 1);
                    }
                    objJLube()
                        .at(v)
                        .show(scene.gameplayStage);
                }
                else {
                    if (Rng.float() < 0.05) {
                        mxnHubol.speak(Rng.choose("MoreWhores0", "MoreWhores1", "MoreWhores2", "MoreWhores3"));
                    }
                    objWhore(spawn.id, spawn.level)
                        .at(v)
                        .show(scene.gameplayStage);
                }

                yield sleep(sleepMs);
            }
        })
        .show();
}

function* createSpawnCommandGenerator(): Generator<SpawnCommand> {
    const variantIdGenerator = createSpawnGeneartor();

    function getSpawn(): Spawn {
        const next = variantIdGenerator.next();
        return next.done ? { kind: "whore", id: "common", level: 1 } : next.value;
    }

    for (let sleepMs = 2000; sleepMs >= 400; sleepMs -= 66) {
        yield { sleepMs, spawn: getSpawn() };
    }
    for (let sleepMs = 400;; sleepMs -= 5) {
        yield { sleepMs: Math.max(200, sleepMs), spawn: getSpawn() };
    }
}

function* createSpawnGeneartor(): Generator<Spawn> {
    for (let i = 0;; i++) {
        if (i % 20 === 4) {
            yield { kind: "j_lube" };
        }

        const level = 1 + Math.floor(i / 30);

        if (i % 16 === 15) {
            yield { kind: "whore", id: "big", level };
        }
        yield { kind: "whore", id: "common", level };
    }
}

type Spawn = Spawn.Whore | Spawn.JLube;

interface SpawnCommand {
    sleepMs: Integer;
    spawn: Spawn;
}

namespace Spawn {
    export interface Whore {
        kind: "whore";
        id: WhoreVariant.Id;
        level: Integer;
    }

    export interface JLube {
        kind: "j_lube";
    }
}
