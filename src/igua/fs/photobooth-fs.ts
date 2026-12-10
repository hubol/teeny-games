import { StorageEntry } from "../../lib/browser/storage-entry";
import { onPrimitiveMutate } from "../../lib/game-engine/routines/on-primitive-mutate";
import { Integer } from "../../lib/math/number-alias-types";
import { DataTheme } from "../data/data-theme";

const photosStorage = new StorageEntry.Local<Array<PhotoboothFs.Photo>>("z_photobooth.photos");
const writeCountStorage = new StorageEntry.Local<Integer>("z_photobooth.write_count");

export const PhotoboothFs = {
    onPhotosChanged() {
        return onPrimitiveMutate(() => writeCountStorage.value ?? 0);
    },
    readPhotos() {
        const photos = photosStorage.value ?? [];
        if (!Array.isArray(photos)) {
            return [];
        }
        return photos;
    },
    writePhoto(photo: PhotoboothFs.Photo) {
        const photos = PhotoboothFs.readPhotos();
        photos.unshift(photo);
        photosStorage.value = photos.slice(0, 3);
        writeCountStorage.value = (writeCountStorage.value ?? 0) + 1;
    },
};

export namespace PhotoboothFs {
    export interface Photo {
        dataUrl: string;
        theme: DataTheme.Id;
        seed: Integer;
    }
}
