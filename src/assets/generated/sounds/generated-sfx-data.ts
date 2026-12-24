// This file is generated

async function sfxs<T>(sfx: (ogg: string) => Promise<T>) {
  const sounds = await Promise.all(
    [
      "charge.ogg",
      "damage.ogg",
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
    Dialog: {
      HereTheyCome: sounds[2],
      Intro: sounds[3],
      JlubeInfo: sounds[4],
      JlubeWarn0: sounds[5],
      JlubeWarn1: sounds[6],
      KidnapStart: sounds[7],
      MoreWhores0: sounds[8],
      MoreWhores1: sounds[9],
      MoreWhores2: sounds[10],
      MoreWhores3: sounds[11],
      Remember: sounds[12],
      ThankYou: sounds[13],
      Vamp0: sounds[14],
      Vamp1: sounds[15],
      Vamp2: sounds[16],
      Vamp3: sounds[17],
      Vamp4: sounds[18],
    },
    Launch: sounds[19],
    Placeholder: sounds[20],
    PowerUp: sounds[21],
  };
}

export const GeneratedSfxData = {
  sfxs,
};
