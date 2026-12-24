import { Sprite, Texture } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { SoundInstance } from "../../lib/game-engine/audio/sound";
import { Instances } from "../../lib/game-engine/instances";
import { sleepf } from "../../lib/game-engine/routines/sleep";
import { SceneLocal } from "../../lib/game-engine/scene-local";
import { container } from "../../lib/pixi/container";
import { Null } from "../../lib/types/null";

export function mxnHubol(obj: Sprite, agapeTx: Texture) {
    const api = {
        defaultTx: obj.texture,
        agapeTx,
    };

    return obj
        .merge({ mxnHubol: api })
        .track(mxnHubol);
}

type MessageId = keyof typeof Sfx["Dialog"];

function objHubolDialog() {
    let currentSfxInstance = Null<SoundInstance>();

    const api = {
        speak(messageId: MessageId) {
            if (currentSfxInstance?.ended === false) {
                const instance = currentSfxInstance;
                instance.linearRamp("gain", 0, 0.1);
                setTimeout(() => instance.stop(), 120);
            }

            const sfx = Sfx.Dialog[messageId];
            const sfxInstance = sfx.rate(0.99, 1.01).playInstance();
            currentSfxInstance = sfxInstance;
            return {
                ended: () => sfxInstance.ended,
            };
        },
    };

    return container()
        .merge({ objHubolDialog: api })
        .coro(function* () {
            while (true) {
                yield () => currentSfxInstance?.ended === false;
                for (const hubolObj of Instances(mxnHubol)) {
                    hubolObj.texture = hubolObj.mxnHubol.agapeTx;
                }
                yield sleepf(8);
                for (const hubolObj of Instances(mxnHubol)) {
                    hubolObj.texture = hubolObj.mxnHubol.defaultTx;
                }
                yield sleepf(8);
            }
        });
}

const CtxDialogSingleton = new SceneLocal(() => objHubolDialog().show());

mxnHubol.speak = function speak (messageId: MessageId) {
    return CtxDialogSingleton.value.objHubolDialog.speak(messageId).ended;
};
