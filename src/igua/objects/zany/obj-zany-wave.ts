import { Graphics } from "pixi.js";
import { nlerp } from "../../../lib/math/number";
import { PseudoRng } from "../../../lib/math/rng";
import { AdjustColor } from "../../../lib/pixi/adjust-color";

export function objZanyWave(rng: PseudoRng) {
    const waveLength = rng.int(150, 250);
    const amplitude = rng.int(20, 60);
    const height = amplitude * 1.3 + rng.int(60);
    const speed = rng.float(-1, 1);

    const gfx = new Graphics().beginFill(0xffffff);

    const count = 200;
    for (let i = 0; i < count * 2; i++) {
        const isFirstRow = i < count;
        const j = isFirstRow ? i : count + (count - i);
        const x = nlerp(-waveLength, 1920 + waveLength, j / count);
        const y = (isFirstRow ? 0 : height) + Math.sin(x / waveLength * Math.PI * 2) * amplitude;
        gfx[i === 0 ? "moveTo" : "lineTo"](x, y);
    }

    return gfx
        .step(self => {
            self.pivot.x += speed;
            while (self.pivot.x >= waveLength) {
                self.pivot.x -= waveLength;
            }
            while (self.pivot.x <= -waveLength) {
                self.pivot.x += waveLength;
            }
        });
}
