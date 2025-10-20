import { AxiosError } from "axios";
import { toastService } from "@/shared/services/toastService";

export class ApiErrorHandler {
  static handle(error: unknown) {
    if (error instanceof AxiosError) {
      const status = error.response?.status;
      switch (status) {
        case 400:
          toastService.show("Неверный запрос (400)");
          break;
        case 401:
          toastService.show("Не авторизован (401)");
          break;
        case 403:
          toastService.show("Доступ запрещен (403)");
          break;
        case 404:
          toastService.show("Ресурс не найден (404)");
          break;
        case 500:
          toastService.show("Внутренняя ошибка сервера (500)");
          break;
        default:
          toastService.show(`Неизвестная ошибка (${status || "?"})`);
      }
    } else if (error instanceof Error) {
      toastService.show(error.message);
    } else {
      toastService.show("Произошла неизвестная ошибка");
    }
    return Promise.reject(error);
  }
}
