import axios from "axios";
import { ApiClient } from "./types";
import { ApiErrorHandler } from "./errorHandler";

export class AxiosClient implements ApiClient {
  private instance = axios.create({
    baseURL: "/api",
    withCredentials: true,
  });

  constructor() {
    this.instance.interceptors.response.use(
      (res) => res,
      (error) => ApiErrorHandler.handle(error)
    );
  }

  async get<T>(url: string) {
    return this.instance.get<T>(url).then((res) => res.data);
  }

  async post<T>(url: string, body?: any) {
    return this.instance.post<T>(url, body).then((res) => res.data);
  }

  async put<T>(url: string, body?: any) {
    return this.instance.put<T>(url, body).then((res) => res.data);
  }

  async delete<T>(url: string) {
    return this.instance.delete<T>(url).then((res) => res.data);
  }
}

export const api_client = new AxiosClient();
