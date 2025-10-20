import { api_client } from "@/shared/api/client";
import { API_ENDPOINTS } from "@/shared/config/api";
import { User } from "../model/types";

export async function getUser(id: string): Promise<User> {
  return api_client.get<User>(`${API_ENDPOINTS.user.single}/${id}`);
}
