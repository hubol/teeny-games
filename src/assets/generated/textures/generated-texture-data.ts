// This file is generated

const atlases = [{ url: require("./atlas0.png"), texturesCount: 51 }];

interface TxData {
  id: string;
  atlas: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

function txs<T>(tx: (data: TxData) => T) {
  return {
    Cell: {
      Human: {
        Face: tx({ id: "Cell.Human.Face", atlas: 0, x: 1081, y: 2302, width: 152, height: 38 }),
        Mitochondrion0: tx({ id: "Cell.Human.Mitochondrion0", atlas: 0, x: 1705, y: 3071, width: 26, height: 24 }),
        Mitochondrion1: tx({ id: "Cell.Human.Mitochondrion1", atlas: 0, x: 1216, y: 2341, width: 18, height: 26 }),
        Nucleus: tx({ id: "Cell.Human.Nucleus", atlas: 0, x: 2595, y: 2859, width: 42, height: 40 }),
      },
    },
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 3034, y: 4088, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 1557, y: 3124, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 1557, y: 3159, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 0, y: 4063, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 926, y: 3968, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 3202, y: 3350, width: 308, height: 208 }),
    },
    Fx: {
      Countdown: {
        Text1: tx({ id: "Fx.Countdown.Text1", atlas: 0, x: 2068, y: 3199, width: 570, height: 808 }),
        Text2: tx({ id: "Fx.Countdown.Text2", atlas: 0, x: 2639, y: 2939, width: 562, height: 776 }),
        Text3: tx({ id: "Fx.Countdown.Text3", atlas: 0, x: 3568, y: 2609, width: 482, height: 790 }),
      },
      Displacement: tx({ id: "Fx.Displacement", atlas: 0, x: 2712, y: 2262, width: 256, height: 256 }),
      Sparkle64Px: tx({ id: "Fx.Sparkle64Px", atlas: 0, x: 1236, y: 3124, width: 320, height: 64 }),
    },
    Overlay: {
      FovInner: tx({ id: "Overlay.FovInner", atlas: 0, x: 3066, y: 0, width: 1024, height: 1024 }),
      Fov: tx({ id: "Overlay.Fov", atlas: 0, x: 211, y: 2943, width: 1024, height: 1024 }),
      WarningError: tx({ id: "Overlay.WarningError", atlas: 0, x: 2652, y: 2554, width: 108, height: 44 }),
    },
    Showcase: {
      Film: tx({ id: "Showcase.Film", atlas: 0, x: 1985, y: 0, width: 1080, height: 1920 }),
      Frame: tx({ id: "Showcase.Frame", atlas: 0, x: 0, y: 2302, width: 1080, height: 640 }),
    },
    Virus: {
      Layers: tx({ id: "Virus.Layers", atlas: 0, x: 1236, y: 3071, width: 468, height: 52 }),
      Outline: tx({ id: "Virus.Outline", atlas: 0, x: 3034, y: 3913, width: 174, height: 174 }),
    },
    Zapatos: {
      Footstep: tx({ id: "Zapatos.Footstep", atlas: 0, x: 1909, y: 3748, width: 158, height: 66 }),
      ParachuteAnimated: tx({ id: "Zapatos.ParachuteAnimated", atlas: 0, x: 3018, y: 2198, width: 1044, height: 410 }),
      ParachuteFace: tx({ id: "Zapatos.ParachuteFace", atlas: 0, x: 211, y: 3968, width: 714, height: 94 }),
      Parachute: tx({ id: "Zapatos.Parachute", atlas: 0, x: 3202, y: 2939, width: 348, height: 410 }),
      Shoes: {
        V0: tx({ id: "Zapatos.Shoes.V0", atlas: 0, x: 3066, y: 1282, width: 1008, height: 285 }),
        V1: tx({ id: "Zapatos.Shoes.V1", atlas: 0, x: 1733, y: 2554, width: 918, height: 304 }),
        V2: tx({ id: "Zapatos.Shoes.V2", atlas: 0, x: 2652, y: 2609, width: 915, height: 329 }),
        V3: tx({ id: "Zapatos.Shoes.V3", atlas: 0, x: 3066, y: 1568, width: 993, height: 291 }),
        V4: tx({ id: "Zapatos.Shoes.V4", atlas: 0, x: 1236, y: 3507, width: 753, height: 240 }),
        V5: tx({ id: "Zapatos.Shoes.V5", atlas: 0, x: 1733, y: 2859, width: 861, height: 339 }),
        V6: tx({ id: "Zapatos.Shoes.V6", atlas: 0, x: 3018, y: 2062, width: 1068, height: 135 }),
        V7: tx({ id: "Zapatos.Shoes.V7", atlas: 0, x: 1751, y: 2062, width: 1266, height: 199 }),
        V8: tx({ id: "Zapatos.Shoes.V8", atlas: 0, x: 1236, y: 3199, width: 831, height: 307 }),
        V9: tx({ id: "Zapatos.Shoes.V9", atlas: 0, x: 1733, y: 2262, width: 978, height: 291 }),
        V10: tx({ id: "Zapatos.Shoes.V10", atlas: 0, x: 0, y: 2068, width: 1113, height: 233 }),
      },
      Title: tx({ id: "Zapatos.Title", atlas: 0, x: 1236, y: 3748, width: 672, height: 340 }),
    },
    Zoo: {
      Clouds: tx({ id: "Zoo.Clouds", atlas: 0, x: 3066, y: 1025, width: 1024, height: 256 }),
      GiraffeWalk0: tx({ id: "Zoo.GiraffeWalk0", atlas: 0, x: 1236, y: 2068, width: 496, height: 1002 }),
      Giraffe: tx({ id: "Zoo.Giraffe", atlas: 0, x: 0, y: 0, width: 1984, height: 1002 }),
      Grass: tx({ id: "Zoo.Grass", atlas: 0, x: 3747, y: 1860, width: 98, height: 188 }),
      MonkeyLeaves: tx({ id: "Zoo.MonkeyLeaves", atlas: 0, x: 3066, y: 1860, width: 680, height: 54 }),
      MonkeyOok: tx({ id: "Zoo.MonkeyOok", atlas: 0, x: 0, y: 1346, width: 1750, height: 360 }),
      MonkeyVines: tx({ id: "Zoo.MonkeyVines", atlas: 0, x: 2639, y: 3913, width: 394, height: 176 }),
      Monkey: tx({ id: "Zoo.Monkey", atlas: 0, x: 0, y: 1707, width: 1750, height: 360 }),
      SunFace: tx({ id: "Zoo.SunFace", atlas: 0, x: 1081, y: 2341, width: 134, height: 100 }),
      Terrain: tx({ id: "Zoo.Terrain", atlas: 0, x: 0, y: 1003, width: 1920, height: 342 }),
      Title: tx({ id: "Zoo.Title", atlas: 0, x: 2639, y: 3716, width: 464, height: 196 }),
      Tree: tx({ id: "Zoo.Tree", atlas: 0, x: 0, y: 2943, width: 210, height: 1080 }),
      Vines: tx({ id: "Zoo.Vines", atlas: 0, x: 1751, y: 1921, width: 1374, height: 140 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};
