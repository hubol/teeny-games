// This file is generated

async function sfxs<T>(sfx: (ogg: string) => Promise<T>) {
  const sounds = await Promise.all(
    [
      "countdown/one.ogg",
      "countdown/three.ogg",
      "countdown/two.ogg",
      "placeholder.ogg",
      "zoo/ook.ogg",
    ].map(sfx),
  );
  return {
    Countdown: {
      One: sounds[0],
      Three: sounds[1],
      Two: sounds[2],
    },
    Placeholder: sounds[3],
    Zoo: {
      Ook: sounds[4],
    },
  };
}

export const GeneratedSfxData = {
  sfxs,
};
