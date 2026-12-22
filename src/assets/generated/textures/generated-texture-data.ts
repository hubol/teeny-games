// This file is generated

const atlases = [
  { url: require("./atlas0.png"), texturesCount: 58 },
  { url: require("./atlas1.png"), texturesCount: 11 },
];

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
        Face: tx({ id: "Cell.Human.Face", atlas: 0, x: 1751, y: 2096, width: 152, height: 38 }),
        Mitochondrion0: tx({ id: "Cell.Human.Mitochondrion0", atlas: 0, x: 4068, y: 1624, width: 26, height: 24 }),
        Mitochondrion1: tx({ id: "Cell.Human.Mitochondrion1", atlas: 0, x: 127, y: 4067, width: 18, height: 26 }),
        Nucleus: tx({ id: "Cell.Human.Nucleus", atlas: 0, x: 4054, y: 3285, width: 42, height: 40 }),
      },
    },
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 3066, y: 1071, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 1694, y: 4059, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 1855, y: 4059, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 0, y: 4067, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 979, y: 3775, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 3252, y: 2282, width: 308, height: 208 }),
    },
    Fx: {
      Countdown: {
        Text1: tx({ id: "Fx.Countdown.Text1", atlas: 0, x: 3066, y: 0, width: 570, height: 808 }),
        Text2: tx({ id: "Fx.Countdown.Text2", atlas: 1, x: 832, y: 1117, width: 562, height: 776 }),
        Text3: tx({ id: "Fx.Countdown.Text3", atlas: 0, x: 3571, y: 3285, width: 482, height: 790 }),
      },
      Displacement: tx({ id: "Fx.Displacement", atlas: 0, x: 3267, y: 3754, width: 256, height: 256 }),
      Sparkle64Px: tx({ id: "Fx.Sparkle64Px", atlas: 0, x: 3066, y: 1006, width: 320, height: 64 }),
    },
    Overlay: {
      FovInner: tx({ id: "Overlay.FovInner", atlas: 0, x: 2546, y: 2729, width: 1024, height: 1024 }),
      Fov: tx({ id: "Overlay.Fov", atlas: 1, x: 0, y: 0, width: 1024, height: 1024 }),
      WarningError: tx({ id: "Overlay.WarningError", atlas: 0, x: 3946, y: 2233, width: 108, height: 44 }),
    },
    Showcase: {
      Film: tx({ id: "Showcase.Film", atlas: 0, x: 1985, y: 0, width: 1080, height: 1920 }),
      Frame: tx({ id: "Showcase.Frame", atlas: 0, x: 1267, y: 3341, width: 1080, height: 640 }),
    },
    Virus: {
      Layers: tx({ id: "Virus.Layers", atlas: 0, x: 1694, y: 3982, width: 468, height: 52 }),
      Outline: tx({ id: "Virus.Outline", atlas: 0, x: 3771, y: 2093, width: 174, height: 174 }),
    },
    Zany: {
      A: tx({ id: "Zany.A", atlas: 0, x: 3946, y: 2093, width: 114, height: 139 }),
      Eyes: tx({ id: "Zany.Eyes", atlas: 0, x: 1751, y: 2282, width: 1500, height: 446 }),
      Heads: tx({ id: "Zany.Heads", atlas: 1, x: 1025, y: 0, width: 1000, height: 446 }),
      Mouth: tx({ id: "Zany.Mouth", atlas: 0, x: 0, y: 2306, width: 1500, height: 446 }),
      N: tx({ id: "Zany.N", atlas: 0, x: 3531, y: 809, width: 136, height: 182 }),
      Shirts: tx({ id: "Zany.Shirts", atlas: 0, x: 0, y: 2753, width: 1500, height: 446 }),
      Swirl: tx({ id: "Zany.Swirl", atlas: 0, x: 1751, y: 2135, width: 124, height: 140 }),
      Torso: tx({ id: "Zany.Torso", atlas: 1, x: 2699, y: 0, width: 500, height: 446 }),
      Y: tx({ id: "Zany.Y", atlas: 0, x: 1114, y: 3541, width: 152, height: 213 }),
      Z: tx({ id: "Zany.Z", atlas: 0, x: 3883, y: 0, width: 201, height: 371 }),
    },
    Zapatos: {
      Background: tx({ id: "Zapatos.Background", atlas: 0, x: 0, y: 1003, width: 1920, height: 598 }),
      Footstep: tx({ id: "Zapatos.Footstep", atlas: 0, x: 3387, y: 1006, width: 158, height: 66 }),
      GrassLarge: tx({ id: "Zapatos.GrassLarge", atlas: 0, x: 1751, y: 1945, width: 159, height: 150 }),
      GrassSmall: tx({ id: "Zapatos.GrassSmall", atlas: 0, x: 2298, y: 3982, width: 49, height: 52 }),
      ParachuteAnimated: tx({ id: "Zapatos.ParachuteAnimated", atlas: 0, x: 1501, y: 2729, width: 1044, height: 410 }),
      ParachuteFace: tx({ id: "Zapatos.ParachuteFace", atlas: 0, x: 979, y: 3982, width: 714, height: 94 }),
      Parachute: tx({ id: "Zapatos.Parachute", atlas: 1, x: 2026, y: 341, width: 348, height: 410 }),
      RockLarge: tx({ id: "Zapatos.RockLarge", atlas: 0, x: 979, y: 3904, width: 117, height: 72 }),
      RockSmall: tx({ id: "Zapatos.RockSmall", atlas: 0, x: 1876, y: 2135, width: 44, height: 24 }),
      Shoes: {
        V0: tx({ id: "Zapatos.Shoes.V0", atlas: 0, x: 3066, y: 1338, width: 1008, height: 285 }),
        V1: tx({ id: "Zapatos.Shoes.V1", atlas: 0, x: 2348, y: 3754, width: 918, height: 304 }),
        V2: tx({ id: "Zapatos.Shoes.V2", atlas: 1, x: 1025, y: 447, width: 915, height: 329 }),
        V3: tx({ id: "Zapatos.Shoes.V3", atlas: 0, x: 3066, y: 1624, width: 993, height: 291 }),
        V4: tx({ id: "Zapatos.Shoes.V4", atlas: 1, x: 0, y: 1734, width: 753, height: 240 }),
        V5: tx({ id: "Zapatos.Shoes.V5", atlas: 1, x: 1025, y: 777, width: 861, height: 339 }),
        V6: tx({ id: "Zapatos.Shoes.V6", atlas: 0, x: 1375, y: 3200, width: 1068, height: 135 }),
        V7: tx({ id: "Zapatos.Shoes.V7", atlas: 0, x: 0, y: 3341, width: 1266, height: 199 }),
        V8: tx({ id: "Zapatos.Shoes.V8", atlas: 1, x: 0, y: 1025, width: 831, height: 307 }),
        V9: tx({ id: "Zapatos.Shoes.V9", atlas: 0, x: 0, y: 3775, width: 978, height: 291 }),
        V10: tx({ id: "Zapatos.Shoes.V10", atlas: 0, x: 0, y: 3541, width: 1113, height: 233 }),
      },
      Star1: tx({ id: "Zapatos.Star1", atlas: 0, x: 103, y: 4067, width: 23, height: 28 }),
      Star: tx({ id: "Zapatos.Star", atlas: 0, x: 1921, y: 1003, width: 57, height: 93 }),
      TitleBorder: tx({ id: "Zapatos.TitleBorder", atlas: 1, x: 0, y: 1333, width: 766, height: 400 }),
      Title: tx({ id: "Zapatos.Title", atlas: 1, x: 2026, y: 0, width: 672, height: 340 }),
    },
    Zoo: {
      Clouds: tx({ id: "Zoo.Clouds", atlas: 0, x: 3066, y: 1081, width: 1024, height: 256 }),
      GiraffeWalk0: tx({ id: "Zoo.GiraffeWalk0", atlas: 0, x: 3571, y: 2282, width: 496, height: 1002 }),
      Giraffe: tx({ id: "Zoo.Giraffe", atlas: 0, x: 0, y: 0, width: 1984, height: 1002 }),
      Grass: tx({ id: "Zoo.Grass", atlas: 0, x: 3672, y: 2093, width: 98, height: 188 }),
      MonkeyLeaves: tx({ id: "Zoo.MonkeyLeaves", atlas: 0, x: 1501, y: 3140, width: 680, height: 54 }),
      MonkeyOok: tx({ id: "Zoo.MonkeyOok", atlas: 0, x: 1921, y: 1921, width: 1750, height: 360 }),
      MonkeyVines: tx({ id: "Zoo.MonkeyVines", atlas: 0, x: 3672, y: 1916, width: 394, height: 176 }),
      Monkey: tx({ id: "Zoo.Monkey", atlas: 0, x: 0, y: 1945, width: 1750, height: 360 }),
      SunFace: tx({ id: "Zoo.SunFace", atlas: 0, x: 2163, y: 3982, width: 134, height: 100 }),
      Terrain: tx({ id: "Zoo.Terrain", atlas: 0, x: 0, y: 1602, width: 1920, height: 342 }),
      Title: tx({ id: "Zoo.Title", atlas: 0, x: 3066, y: 809, width: 464, height: 196 }),
      Tree: tx({ id: "Zoo.Tree", atlas: 0, x: 3672, y: 0, width: 210, height: 1080 }),
      Vines: tx({ id: "Zoo.Vines", atlas: 0, x: 0, y: 3200, width: 1374, height: 140 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};
