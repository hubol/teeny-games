export function sleep(ms: number) {
    // TODO Fixed FPS
    // 60frames / 1000ms
    ms *= 0.03;
    return () => --ms <= 0;
}

export function sleepf(frames: number) {
    return () => frames-- <= 0;
}
