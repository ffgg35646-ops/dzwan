const isWeb = typeof window !== "undefined";

export const API_BASE_URL = isWeb
  ? "/api"
  : process.env.EXPO_PUBLIC_API_URL || "http://localhost:4000/api";
