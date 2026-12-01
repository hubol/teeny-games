// This file is generated

async function sfxs<T>(sfx: (ogg: string) => Promise<T>) {
  const sounds = await Promise.all(
    [
      "capture/evaporate.ogg",
      "capture/flash.ogg",
      "countdown/one.ogg",
      "countdown/three.ogg",
      "countdown/two.ogg",
      "placeholder.ogg",
      "zoo/ook.ogg",
    ].map(sfx),
  );
  return {
    Capture: {
      Evaporate: sounds[0],
      Flash: sounds[1],
    },
    Countdown: {
      One: sounds[2],
      Three: sounds[3],
      Two: sounds[4],
    },
    Placeholder: sounds[5],
    Zoo: {
      Ook: sounds[6],
    },
  };
}

export const GeneratedSfxData = {
  sfxs,
};
