// This file is generated

import { Container, Sprite } from "pixi.js";

import { OgmoEntityResolvers as r } from "../../../igua/ogmo/entity-resolvers";
import { OgmoFactory } from "../../../igua/ogmo/factory";
import { Tx } from "../../../assets/textures";

const { createEntity: e, createDecal: d, applyLevel, createDecalGroup: dg } = OgmoFactory;

export const Lvl = {
  Placeholder: (): LvlType.Placeholder => {
    applyLevel({ width: 500, height: 280, backgroundTint: 0x408000 });
    return {
      FontFlaccid: d(Tx.Font.Flaccid, { x: 160, y: 216, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      Group1: dg(320, 192, "Group 1", "BackDecals"),
      FontErotixLight: d(Tx.Font.ErotixLight, { x: 320, y: 192, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, groupName: "Group 1", tint: 0xffffff }, "BackDecals"),
      FontErotix: d(Tx.Font.Erotix, { x: 328, y: 232, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, groupName: "Group 1", tint: 0xffffff }, "BackDecals"),
      Block: e(r["Block"], { x: 0, y: 192, width: 176, height: 88, values: { name: "", visible: true }, tint: 0x000000 }, "Entities"),
      FontDiggit: d(Tx.Font.Diggit, { x: 408, y: 32, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "FrontDecals"),
      Region: e(r["Region"], { x: 72, y: 40, width: 240, height: 120, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "RegionEntities"),
      Marker: e(r["Marker"], { x: 120, y: 88, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "MarkerEntities"),
      Marker_1: e(r["Marker"], { x: 184, y: 120, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "MarkerEntities"),
      Marker_2: e(r["Marker"], { x: 280, y: 112, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "MarkerEntities"),
      Marker_3: e(r["Marker"], { x: 272, y: 64, values: { name: "", depth: 0 }, tint: 0x00ff00 }, "MarkerEntities"),
    };
  },
  ZanyBack: (): LvlType.ZanyBack => {
    applyLevel({ width: 1920, height: 1080, backgroundTint: 0x408000 });
    return {
      ZanySwirl: d(Tx.Zany.Swirl, { x: 1644, y: 178, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.7, originY: 0.4, tint: 0xffffff }, "FrontDecals"),
      ZanySwirl_1: d(Tx.Zany.Swirl, { x: 1871, y: 555, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.7, originY: 0.4, tint: 0xffffff }, "FrontDecals"),
      ZanySwirl_2: d(Tx.Zany.Swirl, { x: 1596, y: 837, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.7, originY: 0.4, tint: 0xffffff }, "FrontDecals"),
      ZanySwirl_3: d(Tx.Zany.Swirl, { x: 1044, y: 1005, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.7, originY: 0.4, tint: 0xffffff }, "FrontDecals"),
      ZanySwirl_4: d(Tx.Zany.Swirl, { x: 482, y: 856, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.7, originY: 0.4, tint: 0xffffff }, "FrontDecals"),
      ZanySwirl_5: d(Tx.Zany.Swirl, { x: 194, y: 976, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.7, originY: 0.4, tint: 0xffffff }, "FrontDecals"),
      ZanySwirl_6: d(Tx.Zany.Swirl, { x: 122, y: 600, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.7, originY: 0.4, tint: 0xffffff }, "FrontDecals"),
      ZanySwirl_7: d(Tx.Zany.Swirl, { x: 250, y: 232, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.7, originY: 0.4, tint: 0xffffff }, "FrontDecals"),
    };
  },
  ZanyFront: (): LvlType.ZanyFront => {
    applyLevel({ width: 1920, height: 1080, backgroundTint: 0x408000 });
    return {
      LettersGroup: dg(362, 146, "LettersGroup", "FrontDecals"),
      ZanyZ: d(Tx.Zany.Z, { x: 362, y: 304, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, groupName: "LettersGroup", tint: 0xffffff }, "FrontDecals"),
      ZanyA: d(Tx.Zany.A, { x: 613, y: 179, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, groupName: "LettersGroup", tint: 0xffffff }, "FrontDecals"),
      ZanyN: d(Tx.Zany.N, { x: 851, y: 146, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, groupName: "LettersGroup", tint: 0xffffff }, "FrontDecals"),
      ZanyY: d(Tx.Zany.Y, { x: 1126, y: 170, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, groupName: "LettersGroup", tint: 0xffffff }, "FrontDecals"),
    };
  },
  ZapatosGround: (): LvlType.ZapatosGround => {
    applyLevel({ width: 1920, height: 1080, backgroundTint: 0x5b44ad });
    return {
      ZapatosGrassLarge: d(Tx.Zapatos.GrassLarge, { x: 67, y: 954, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x7c62df }, "BackDecals"),
      ZapatosGrassLarge_1: d(Tx.Zapatos.GrassLarge, { x: 177, y: 1011, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosGrassLarge_2: d(Tx.Zapatos.GrassLarge, { x: 1891, y: 954, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x7c62df }, "BackDecals"),
      ZapatosGrassLarge_3: d(Tx.Zapatos.GrassLarge, { x: 1777, y: 1019, scaleX: -1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosGrassLarge_4: d(Tx.Zapatos.GrassLarge, { x: 1593, y: 995, scaleX: -1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosRockLarge: d(Tx.Zapatos.RockLarge, { x: 40, y: 704, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosRockSmall: d(Tx.Zapatos.RockSmall, { x: 88, y: 752, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosRockLarge_1: d(Tx.Zapatos.RockLarge, { x: 1888, y: 616, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosRockSmall_1: d(Tx.Zapatos.RockSmall, { x: 1832, y: 664, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
    };
  },
  ZapatosSky: (): LvlType.ZapatosSky => {
    applyLevel({ width: 1920, height: 1080, backgroundTint: 0x0d1849 });
    return {
      ZapatosStar: d(Tx.Zapatos.Star, { x: 168, y: 128, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar_1: d(Tx.Zapatos.Star, { x: 91, y: 194, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar_2: d(Tx.Zapatos.Star, { x: 179, y: 257, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xff005c }, "BackDecals"),
      ZapatosStar_3: d(Tx.Zapatos.Star, { x: 1264, y: 16, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar_4: d(Tx.Zapatos.Star, { x: 1187, y: 82, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar_5: d(Tx.Zapatos.Star, { x: 1275, y: 145, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xff005c }, "BackDecals"),
      ZapatosStar_6: d(Tx.Zapatos.Star, { x: 1776, y: 176, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar_7: d(Tx.Zapatos.Star, { x: 1699, y: 242, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar_8: d(Tx.Zapatos.Star, { x: 1787, y: 305, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xff005c }, "BackDecals"),
      ZapatosStar1: d(Tx.Zapatos.Star1, { x: 78, y: 330, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_1: d(Tx.Zapatos.Star1, { x: -7, y: 352, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_2: d(Tx.Zapatos.Star1, { x: 22, y: 428, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_3: d(Tx.Zapatos.Star1, { x: 558, y: 82, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_4: d(Tx.Zapatos.Star1, { x: 417, y: 112, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_5: d(Tx.Zapatos.Star1, { x: 478, y: 212, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_6: d(Tx.Zapatos.Star1, { x: 574, y: 172, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar1_7: d(Tx.Zapatos.Star1, { x: 686, y: 129, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar1_8: d(Tx.Zapatos.Star1, { x: 751, y: 255, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar1_9: d(Tx.Zapatos.Star1, { x: 815, y: 183, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar1_10: d(Tx.Zapatos.Star1, { x: 854, y: 100, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_11: d(Tx.Zapatos.Star1, { x: 958, y: 212, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_12: d(Tx.Zapatos.Star1, { x: 1030, y: 100, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_13: d(Tx.Zapatos.Star1, { x: 1383, y: 279, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar1_14: d(Tx.Zapatos.Star1, { x: 1447, y: 207, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar1_15: d(Tx.Zapatos.Star1, { x: 1486, y: 124, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_16: d(Tx.Zapatos.Star1, { x: 1590, y: 236, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosStar1_17: d(Tx.Zapatos.Star1, { x: 1871, y: 375, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar1_18: d(Tx.Zapatos.Star1, { x: 1935, y: 303, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x5b44ad }, "BackDecals"),
      ZapatosStar1_19: d(Tx.Zapatos.Star1, { x: 1974, y: 220, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0xffffff }, "BackDecals"),
      ZapatosGrassSmall: d(Tx.Zapatos.GrassSmall, { x: 242, y: 467, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosGrassSmall_1: d(Tx.Zapatos.GrassSmall, { x: 191, y: 490, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosGrassSmall_2: d(Tx.Zapatos.GrassSmall, { x: 137, y: 481, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosGrassSmall_3: d(Tx.Zapatos.GrassSmall, { x: 158, y: 504, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x7c62df }, "BackDecals"),
      ZapatosGrassSmall_4: d(Tx.Zapatos.GrassSmall, { x: 1807, y: 522, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosGrassSmall_5: d(Tx.Zapatos.GrassSmall, { x: 1742, y: 524, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x7c62df }, "BackDecals"),
      ZapatosGrassSmall_6: d(Tx.Zapatos.GrassSmall, { x: 1745, y: 553, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
      ZapatosGrassSmall_7: d(Tx.Zapatos.GrassSmall, { x: 1910, y: 508, scaleX: -1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x7c62df }, "BackDecals"),
      ZapatosGrassSmall_8: d(Tx.Zapatos.GrassSmall, { x: 22, y: 520, scaleX: -1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x7c62df }, "BackDecals"),
      ZapatosGrassSmall_9: d(Tx.Zapatos.GrassSmall, { x: 1, y: 545, scaleX: 1, scaleY: 1, rotation: 0, originX: 0.5, originY: 0.5, tint: 0x412e88 }, "BackDecals"),
    };
  },
};

export namespace LvlType {
  export type Placeholder = {
    FontFlaccid: Sprite;
    Group1: Container<Sprite>;
    FontErotixLight: Sprite;
    FontErotix: Sprite;
    Block: ReturnType<(typeof r)["Block"]>;
    FontDiggit: Sprite;
    Region: ReturnType<(typeof r)["Region"]>;
    Marker: ReturnType<(typeof r)["Marker"]>;
    Marker_1: ReturnType<(typeof r)["Marker"]>;
    Marker_2: ReturnType<(typeof r)["Marker"]>;
    Marker_3: ReturnType<(typeof r)["Marker"]>;
  };
  export type ZanyBack = {
    ZanySwirl: Sprite;
    ZanySwirl_1: Sprite;
    ZanySwirl_2: Sprite;
    ZanySwirl_3: Sprite;
    ZanySwirl_4: Sprite;
    ZanySwirl_5: Sprite;
    ZanySwirl_6: Sprite;
    ZanySwirl_7: Sprite;
  };
  export type ZanyFront = {
    LettersGroup: Container<Sprite>;
    ZanyZ: Sprite;
    ZanyA: Sprite;
    ZanyN: Sprite;
    ZanyY: Sprite;
  };
  export type ZapatosGround = {
    ZapatosGrassLarge: Sprite;
    ZapatosGrassLarge_1: Sprite;
    ZapatosGrassLarge_2: Sprite;
    ZapatosGrassLarge_3: Sprite;
    ZapatosGrassLarge_4: Sprite;
    ZapatosRockLarge: Sprite;
    ZapatosRockSmall: Sprite;
    ZapatosRockLarge_1: Sprite;
    ZapatosRockSmall_1: Sprite;
  };
  export type ZapatosSky = {
    ZapatosStar: Sprite;
    ZapatosStar_1: Sprite;
    ZapatosStar_2: Sprite;
    ZapatosStar_3: Sprite;
    ZapatosStar_4: Sprite;
    ZapatosStar_5: Sprite;
    ZapatosStar_6: Sprite;
    ZapatosStar_7: Sprite;
    ZapatosStar_8: Sprite;
    ZapatosStar1: Sprite;
    ZapatosStar1_1: Sprite;
    ZapatosStar1_2: Sprite;
    ZapatosStar1_3: Sprite;
    ZapatosStar1_4: Sprite;
    ZapatosStar1_5: Sprite;
    ZapatosStar1_6: Sprite;
    ZapatosStar1_7: Sprite;
    ZapatosStar1_8: Sprite;
    ZapatosStar1_9: Sprite;
    ZapatosStar1_10: Sprite;
    ZapatosStar1_11: Sprite;
    ZapatosStar1_12: Sprite;
    ZapatosStar1_13: Sprite;
    ZapatosStar1_14: Sprite;
    ZapatosStar1_15: Sprite;
    ZapatosStar1_16: Sprite;
    ZapatosStar1_17: Sprite;
    ZapatosStar1_18: Sprite;
    ZapatosStar1_19: Sprite;
    ZapatosGrassSmall: Sprite;
    ZapatosGrassSmall_1: Sprite;
    ZapatosGrassSmall_2: Sprite;
    ZapatosGrassSmall_3: Sprite;
    ZapatosGrassSmall_4: Sprite;
    ZapatosGrassSmall_5: Sprite;
    ZapatosGrassSmall_6: Sprite;
    ZapatosGrassSmall_7: Sprite;
    ZapatosGrassSmall_8: Sprite;
    ZapatosGrassSmall_9: Sprite;
  };
}
