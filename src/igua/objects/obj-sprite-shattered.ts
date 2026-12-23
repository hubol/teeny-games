import { Rectangle, Sprite, Texture } from "pixi.js";
import { sleepf } from "../../lib/game-engine/routines/sleep";
import { Integer } from "../../lib/math/number-alias-types";
import { Rng } from "../../lib/math/rng";
import { vnew } from "../../lib/math/vector-type";
import { container } from "../../lib/pixi/container";

const shatterPieces = new Map<Texture, ShatterPiece[]>();

interface ShatterPiece {
    tx: Texture;
    x: Integer;
    y: Integer;
}

export function objSpriteShattered(tx: Texture) {
    const pieces = getShatterPieces(tx);
    const speeds = pieces.map(() => vnew(Rng.float(-1, 1), Rng.float(-0.5, 2)));
    const maxY = tx.height - size;

    return container(
        ...pieces.map(piece => Sprite.from(piece.tx).at(piece)),
    )
        .step((self) => {
            for (let i = 0; i < self.children.length; i++) {
                const speed = speeds[i];
                const obj = self.children[i];
                const piece = pieces[i];

                obj.add(speed);
                if (obj.y >= maxY) {
                    speed.at(0, 0);
                    obj.y = maxY;
                }
                else {
                    speed.y += 0.5;
                }
            }
        })
        .coro(function* (self) {
            yield sleepf(60);
            self.destroy();
        });
}

const size = 4;

function getShatterPieces(tx: Texture) {
    if (!shatterPieces.has(tx)) {
        const { width, height } = tx;
        const maxY = height - size;

        const pieces = new Array<ShatterPiece>();

        for (let y = maxY; y >= 0; y -= size) {
            for (let x = 0; x < width; x += size) {
                const pieceTx = new Texture(
                    tx.baseTexture,
                    new Rectangle(tx.frame.x + x, tx.frame.y + y, size, size),
                );

                pieces.push({
                    tx: pieceTx,
                    x,
                    y,
                });
            }
        }

        shatterPieces.set(tx, pieces);
    }

    return shatterPieces.get(tx)!;
}
