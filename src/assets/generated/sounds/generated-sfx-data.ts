// This file is generated

async function sfxs<T>(sfx: (ogg: string) => Promise<T>) {
  const sounds = await Promise.all(
    [
      "charge.ogg",
      "damage.ogg",
      "defeat/v0.ogg",
      "defeat/v1.ogg",
      "defeat/v2.ogg",
      "dialog/here they come.ogg",
      "dialog/intro.ogg",
      "dialog/jlube info.ogg",
      "dialog/jlube warn 0.ogg",
      "dialog/jlube warn 1.ogg",
      "dialog/kidnap start.ogg",
      "dialog/more whores 0.ogg",
      "dialog/more whores 1.ogg",
      "dialog/more whores 2.ogg",
      "dialog/more whores 3.ogg",
      "dialog/remember.ogg",
      "dialog/thank you.ogg",
      "dialog/vamp 0.ogg",
      "dialog/vamp 1.ogg",
      "dialog/vamp 2.ogg",
      "dialog/vamp 3.ogg",
      "dialog/vamp 4.ogg",
      "launch.ogg",
      "placeholder.ogg",
      "power up.ogg",
    ].map(sfx),
  );
  return {
    Charge: sounds[0],
    Damage: sounds[1],
    Defeat: {
      V0: sounds[2],
      V1: sounds[3],
      V2: sounds[4],
    },
    Dialog: {
      HereTheyCome: sounds[5],
      Intro: sounds[6],
      JlubeInfo: sounds[7],
      JlubeWarn0: sounds[8],
      JlubeWarn1: sounds[9],
      KidnapStart: sounds[10],
      MoreWhores0: sounds[11],
      MoreWhores1: sounds[12],
      MoreWhores2: sounds[13],
      MoreWhores3: sounds[14],
      Remember: sounds[15],
      ThankYou: sounds[16],
      Vamp0: sounds[17],
      Vamp1: sounds[18],
      Vamp2: sounds[19],
      Vamp3: sounds[20],
      Vamp4: sounds[21],
    },
    Launch: sounds[22],
    Placeholder: sounds[23],
    PowerUp: sounds[24],
  };
}

export const GeneratedSfxData = {
  sfxs,
};
