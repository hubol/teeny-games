// This file is generated

const atlases = [{ url: require("./atlas0.png"), texturesCount: 17 }];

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
        Face: tx({ id: "Cell.Human.Face", atlas: 0, x: 1591, y: 416, width: 152, height: 38 }),
        Mitochondrion0: tx({ id: "Cell.Human.Mitochondrion0", atlas: 0, x: 1303, y: 603, width: 26, height: 24 }),
        Mitochondrion1: tx({ id: "Cell.Human.Mitochondrion1", atlas: 0, x: 1309, y: 558, width: 18, height: 26 }),
        Nucleus: tx({ id: "Cell.Human.Nucleus", atlas: 0, x: 1200, y: 628, width: 42, height: 40 }),
      },
    },
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 1200, y: 549, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 1200, y: 673, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 1361, y: 673, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 1200, y: 603, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 1494, y: 287, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 1025, y: 340, width: 308, height: 208 }),
    },
    Fx: {
      Displacement: tx({ id: "Fx.Displacement", atlas: 0, x: 1334, y: 416, width: 256, height: 256 }),
    },
    Overlay: {
      FovInner: tx({ id: "Overlay.FovInner", atlas: 0, x: 0, y: 287, width: 1024, height: 1024 }),
      Fov: tx({ id: "Overlay.Fov", atlas: 0, x: 1751, y: 0, width: 1024, height: 1024 }),
      WarningError: tx({ id: "Overlay.WarningError", atlas: 0, x: 1200, y: 558, width: 108, height: 44 }),
    },
    Virus: {
      Layers: tx({ id: "Virus.Layers", atlas: 0, x: 1025, y: 287, width: 468, height: 52 }),
      Outline: tx({ id: "Virus.Outline", atlas: 0, x: 1025, y: 549, width: 174, height: 174 }),
    },
    Zoo: {
      Monkey: tx({ id: "Zoo.Monkey", atlas: 0, x: 0, y: 0, width: 1750, height: 286 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};
