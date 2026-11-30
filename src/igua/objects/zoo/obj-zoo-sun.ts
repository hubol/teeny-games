import { Graphics, ILineStyleOptions, LINE_CAP } from "pixi.js";
import { container } from "../../../lib/pixi/container";

export function objZooSun() {
    const options: ILineStyleOptions = { cap: LINE_CAP.ROUND, width: 14, color: 0xFFE251 };
    const radius = 128;

    return container(
        new Graphics()
            .beginFill(0xFFE251)
            .drawCircle(0, 0, radius),
        new Graphics()
            .coro(function* (self) {
                self.clear().lineStyle(options);
                const count = 16;
                for (let i = 0; i < count; i++) {
                    const r = i * Math.PI * 2 / count;
                    const nx = Math.sin(r);
                    const ny = Math.cos(r);

                    const start = radius + 32;
                    const end = radius + 70;

                    self
                        .moveTo(nx * start, ny * start)
                        .lineTo(nx * end, ny * end);
                }
            })
            .step(self => {
                self.angle += 0.1;
            }),
    );
}
