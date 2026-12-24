import { Mzk } from "../../assets/music";
import { Sfx } from "../../assets/sounds";
import { onPrimitiveMutate } from "../../lib/game-engine/routines/on-primitive-mutate";
import { SceneLocal } from "../../lib/game-engine/scene-local";
import { Rng } from "../../lib/math/rng";
import { VectorSimple } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";
import { Jukebox } from "../core/igua-audio";

function objDefeatSting() {
    const api = {
        requestedPositions: Array<VectorSimple>(),
    };

    const bpm = 200;
    const measureLength = 1 / 4;
    const mzk = Mzk.Santa;

    const trueMeasureSeconds = (60 / bpm) * 4;
    const seconds = trueMeasureSeconds * measureLength;
    const getMeasureIndex = () => Math.floor(Jukebox.getEstimatedPlayheadPosition(mzk) / seconds);

    const sfxs = Object.values(Sfx.Defeat);

    return container()
        .merge({ objDefeatSting: api })
        .coro(function* () {
            while (true) {
                yield onPrimitiveMutate(getMeasureIndex);
                for (const position of api.requestedPositions) {
                    const pan = Math.max(-1, Math.min(1, (position.x - 320) / 320));
                    Rng.item(sfxs).rate(0.8, 1.2).pan(pan).gain(0.6).play();
                }
                api.requestedPositions.length = 0;
            }
        });
}

const defeatStingObj = new SceneLocal(() => objDefeatSting().show());

export const objDefeatStingInstance = {
    request(position: VectorSimple) {
        defeatStingObj.value.objDefeatSting.requestedPositions.push(position);
    },
};
