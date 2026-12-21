import { CanvasSpaceTransformer } from "./canvas-space-transformer";

export interface MouseListenerPublic {
    readonly x: number;
    readonly y: number;
    readonly isPositionKnown: boolean;
    readonly isDown: boolean;
    // readonly justWentDown: boolean;
}

export class MouseListener implements MouseListenerPublic {
    private readonly _canvasSpaceTransformer: CanvasSpaceTransformer;

    // TODO should be able to apply canvas after construction
    constructor(canvasEl: HTMLCanvasElement) {
        this._canvasSpaceTransformer = new CanvasSpaceTransformer(canvasEl);
    }

    x = 0;
    y = 0;
    isPositionKnown = false;
    isDown = false;
    // justWentDown = false;

    tick() {
        // this.justWentDown = this._nextState.downCount > 0;
    }

    start() {
        const handlePointerEvent = (e: PointerEvent) => {
            const v = this._canvasSpaceTransformer.transformClientPoint(e.clientX, e.clientY);
            this.x = v.x;
            this.y = v.y;
            this.isPositionKnown = true;
        };

        document.addEventListener("pointermove", handlePointerEvent);

        document.addEventListener("pointerdown", e => {
            handlePointerEvent(e);
            this.isDown = true;
            // this._nextState.downCount++;
        });
        document.addEventListener("pointerup", e => {
            handlePointerEvent(e);
            this.isDown = false;
        });
    }
}
