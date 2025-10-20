import { api_client } from "../client";
import { API_ENDPOINTS } from "@/shared/config/api";

export const userRequests = {
  getAllUsers: () => api_client.get(API_ENDPOINTS.user.all),
};
