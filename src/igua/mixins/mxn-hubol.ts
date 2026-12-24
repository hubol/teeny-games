import { Sprite, Texture } from "pixi.js";
import { Sfx } from "../../assets/sounds";
import { SoundInstance } from "../../lib/game-engine/audio/sound";
import { Instances } from "../../lib/game-engine/instances";
import { sleepf } from "../../lib/game-engine/routines/sleep";
import { SceneLocal } from "../../lib/game-engine/scene-local";
import { Integer } from "../../lib/math/number-alias-types";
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

function objHubolDialog() {
    let currentSfxInstance = Null<SoundInstance>();
    let currentPriority = -999;

    const api = {
        speak(messageId: mxnHubol.MessageId, priority: Integer) {
            if (currentSfxInstance?.ended === false) {
                if (priority <= currentPriority) {
                    return {
                        ended: () => true,
                    };
                }
                const instance = currentSfxInstance;
                instance.linearRamp("gain", 0, 0.1);
                setTimeout(() => instance.stop(), 120);
            }

            const sfx = Sfx.Dialog[messageId];
            const sfxInstance = sfx.rate(0.99, 1.01).playInstance();
            currentSfxInstance = sfxInstance;
            currentPriority = priority;
            return {
                ended: () => sfxInstance.ended,
            };
        },
        get isSpeaking() {
            return currentSfxInstance?.ended === false;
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
        })
        .on("destroyed", () => currentSfxInstance?.stop());
}

const CtxDialogSingleton = new SceneLocal(() => objHubolDialog().show());

mxnHubol.speak = function speak (messageId: mxnHubol.MessageId, priority = 0) {
    return CtxDialogSingleton.value.objHubolDialog.speak(messageId, priority).ended;
};

mxnHubol.isSpeaking = function isSpeaking () {
    return CtxDialogSingleton.value.objHubolDialog.isSpeaking;
};

export namespace mxnHubol {
    export type MessageId = keyof typeof Sfx["Dialog"];
}
