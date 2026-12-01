// This file is generated

async function sfxs<T>(sfx: (ogg: string) => Promise<T>) {
  const sounds = await Promise.all(
    [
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
      Flash: sounds[0],
    },
    Countdown: {
      One: sounds[1],
      Three: sounds[2],
      Two: sounds[3],
    },
    Placeholder: sounds[4],
    Zoo: {
      Ook: sounds[5],
    },
  };
}

export const GeneratedSfxData = {
  sfxs,
};
