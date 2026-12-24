// This file is generated

async function sfxs<T>(sfx: (ogg: string) => Promise<T>) {
  const sounds = await Promise.all(
    [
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
      "placeholder.ogg",
    ].map(sfx),
  );
  return {
    Dialog: {
      HereTheyCome: sounds[0],
      Intro: sounds[1],
      JlubeInfo: sounds[2],
      JlubeWarn0: sounds[3],
      JlubeWarn1: sounds[4],
      KidnapStart: sounds[5],
      MoreWhores0: sounds[6],
      MoreWhores1: sounds[7],
      MoreWhores2: sounds[8],
      MoreWhores3: sounds[9],
      Remember: sounds[10],
      ThankYou: sounds[11],
    },
    Placeholder: sounds[12],
  };
}

export const GeneratedSfxData = {
  sfxs,
};
