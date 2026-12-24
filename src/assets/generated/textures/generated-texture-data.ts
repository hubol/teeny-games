// This file is generated

const atlases = [{ url: require("./atlas0.png"), texturesCount: 24 }];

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
    Anal: {
      Colon: tx({ id: "Anal.Colon", atlas: 0, x: 0, y: 0, width: 640, height: 76 }),
      Prostate: tx({ id: "Anal.Prostate", atlas: 0, x: 950, y: 158, width: 61, height: 15 }),
    },
    Arrow: tx({ id: "Arrow", atlas: 0, x: 950, y: 174, width: 43, height: 28 }),
    Characters: {
      ColePleasure: tx({ id: "Characters.ColePleasure", atlas: 0, x: 854, y: 417, width: 69, height: 72 }),
      Cole: tx({ id: "Characters.Cole", atlas: 0, x: 924, y: 487, width: 69, height: 72 }),
      HubolMiniSpeak: tx({ id: "Characters.HubolMiniSpeak", atlas: 0, x: 924, y: 442, width: 35, height: 21 }),
      HubolMini: tx({ id: "Characters.HubolMini", atlas: 0, x: 924, y: 464, width: 35, height: 21 }),
      HubolSpeak: tx({ id: "Characters.HubolSpeak", atlas: 0, x: 950, y: 0, width: 69, height: 78 }),
      Hubol: tx({ id: "Characters.Hubol", atlas: 0, x: 950, y: 79, width: 69, height: 78 }),
      WhoreLarge: tx({ id: "Characters.WhoreLarge", atlas: 0, x: 641, y: 338, width: 212, height: 100 }),
      Whore: tx({ id: "Characters.Whore", atlas: 0, x: 0, y: 959, width: 138, height: 61 }),
    },
    CursorInner: tx({ id: "CursorInner", atlas: 0, x: 1007, y: 174, width: 16, height: 16 }),
    Cursor: tx({ id: "Cursor", atlas: 0, x: 994, y: 487, width: 30, height: 30 }),
    Ending: tx({ id: "Ending", atlas: 0, x: 0, y: 77, width: 640, height: 440 }),
    Font: {
      Diggit: tx({ id: "Font.Diggit", atlas: 0, x: 854, y: 408, width: 128, height: 8 }),
      ErotixLight: tx({ id: "Font.ErotixLight", atlas: 0, x: 854, y: 338, width: 160, height: 34 }),
      Erotix: tx({ id: "Font.Erotix", atlas: 0, x: 854, y: 373, width: 160, height: 34 }),
      Flaccid: tx({ id: "Font.Flaccid", atlas: 0, x: 898, y: 254, width: 102, height: 24 }),
      GoodBoy: tx({ id: "Font.GoodBoy", atlas: 0, x: 641, y: 209, width: 256, height: 128 }),
      OldMaiden: tx({ id: "Font.OldMaiden", atlas: 0, x: 641, y: 0, width: 308, height: 208 }),
    },
    JLube: tx({ id: "JLube", atlas: 0, x: 983, y: 408, width: 37, height: 78 }),
    Missile: tx({ id: "Missile", atlas: 0, x: 924, y: 417, width: 48, height: 24 }),
    Overlay: {
      Frame: tx({ id: "Overlay.Frame", atlas: 0, x: 0, y: 518, width: 640, height: 440 }),
      WarningError: tx({ id: "Overlay.WarningError", atlas: 0, x: 898, y: 209, width: 108, height: 44 }),
    },
  };
}

export const GeneratedTextureData = {
  atlases,
  txs,
};
