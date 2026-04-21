import { getPlaceholderImage } from "../utils/imageUtils";

export const ProfileService = {
  getProfilePhoto(username: string): string {
    return getPlaceholderImage(400, 400, username);
  },
};
