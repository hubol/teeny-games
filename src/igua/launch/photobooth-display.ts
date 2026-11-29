import { IcmUrl } from "../utils/icm-url";

export const PhotoboothDisplay = {
    mode: IcmUrl.screenIndex === 0 ? "capture" as const : "showcase" as const,
};
