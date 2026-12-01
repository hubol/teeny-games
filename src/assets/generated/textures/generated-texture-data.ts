// This file is generated

const atlases = [{ url: require("./atlas0.png"), texturesCount: 34 }];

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
        Face: tx({ id: "Cell.Human.Face", atlas: 0, x: 3908, y: 364, width: 152, height: 38 }),
        Mitochondrion0: tx({ id: "Cell.Human.Mitochondrion0", atlas: 0, x: 4061, y: 364, width: 26, height: 24 }),
        Mitochondrion1: tx({ id: "Cell.Human.Mitochondrion1", atlas: 0, x: 3659, y: 1041, width: 18, height: 26 }),
        Nucleus: tx({ id: "Cell.Human.Nucleus", atlas: 0, x: 4053, y: 403, width: 42, height: 40 }),
      },
    },
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 980, y: 3870, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 3337, y: 1041, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 3498, y: 1041, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 3989, y: 929, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 3732, y: 929, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 1431, y: 3870, width: 308, height: 208 }),
    },
    Fx: {
      Countdown: {
        Text1: tx({ id: "Fx.Countdown.Text1", atlas: 0, x: 3337, y: 0, width: 570, height: 808 }),
        Text2: tx({ id: "Fx.Countdown.Text2", atlas: 0, x: 980, y: 3093, width: 562, height: 776 }),
        Text3: tx({ id: "Fx.Countdown.Text3", atlas: 0, x: 497, y: 3093, width: 482, height: 790 }),
      },
      Displacement: tx({ id: "Fx.Displacement", atlas: 0, x: 3066, y: 1338, width: 256, height: 256 }),
      Sparkle64Px: tx({ id: "Fx.Sparkle64Px", atlas: 0, x: 3732, y: 864, width: 320, height: 64 }),
    },
    Overlay: {
      FovInner: tx({ id: "Overlay.FovInner", atlas: 0, x: 0, y: 2068, width: 1024, height: 1024 }),
      Fov: tx({ id: "Overlay.Fov", atlas: 0, x: 1025, y: 2068, width: 1024, height: 1024 }),
      WarningError: tx({ id: "Overlay.WarningError", atlas: 0, x: 3908, y: 504, width: 108, height: 44 }),
    },
    Showcase: {
      Film: tx({ id: "Showcase.Film", atlas: 0, x: 1985, y: 0, width: 1080, height: 1920 }),
    },
    Virus: {
      Layers: tx({ id: "Virus.Layers", atlas: 0, x: 497, y: 3884, width: 468, height: 52 }),
      Outline: tx({ id: "Virus.Outline", atlas: 0, x: 3908, y: 189, width: 174, height: 174 }),
    },
    Zoo: {
      Clouds: tx({ id: "Zoo.Clouds", atlas: 0, x: 3066, y: 1081, width: 1024, height: 256 }),
      GiraffeWalk0: tx({ id: "Zoo.GiraffeWalk0", atlas: 0, x: 0, y: 3093, width: 496, height: 1002 }),
      Giraffe: tx({ id: "Zoo.Giraffe", atlas: 0, x: 0, y: 0, width: 1984, height: 1002 }),
      Grass: tx({ id: "Zoo.Grass", atlas: 0, x: 3908, y: 0, width: 98, height: 188 }),
      MonkeyLeaves: tx({ id: "Zoo.MonkeyLeaves", atlas: 0, x: 3337, y: 809, width: 680, height: 54 }),
      MonkeyOok: tx({ id: "Zoo.MonkeyOok", atlas: 0, x: 0, y: 1346, width: 1750, height: 360 }),
      MonkeyVines: tx({ id: "Zoo.MonkeyVines", atlas: 0, x: 3337, y: 864, width: 394, height: 176 }),
      Monkey: tx({ id: "Zoo.Monkey", atlas: 0, x: 0, y: 1707, width: 1750, height: 360 }),
      SunFace: tx({ id: "Zoo.SunFace", atlas: 0, x: 3908, y: 403, width: 134, height: 100 }),
      Terrain: tx({ id: "Zoo.Terrain", atlas: 0, x: 0, y: 1003, width: 1920, height: 342 }),
      Title: tx({ id: "Zoo.Title", atlas: 0, x: 966, y: 3884, width: 464, height: 196 }),
      Tree: tx({ id: "Zoo.Tree", atlas: 0, x: 3126, y: 0, width: 210, height: 1080 }),
      Vines: tx({ id: "Zoo.Vines", atlas: 0, x: 1751, y: 1921, width: 1374, height: 140 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};
