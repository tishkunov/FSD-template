// Пример toastService для уведомлений
// В реальном проекте импортируйте toast из 'react-toastify' или другой библиотеки
// import { toast } from 'react-toastify';

class ToastService {
  show(message: string, type: "error" | "success" = "error") {
    // Здесь может быть: toast.error(message) или toast.success(message)
    // Пока просто console.log для примера
    console[type === "error" ? "error" : "log"](message);
  }
}

export const toastService = new ToastService();
