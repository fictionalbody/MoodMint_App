import { baseAPI } from "@/core/api";

export const refreshToken = async () => {
  try {
    const response = await baseAPI.refreshToken();
    const { access_token } = response.data;

    return access_token;
  } catch (error) {
    throw error;
  }
};
