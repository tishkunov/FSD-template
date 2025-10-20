import { User } from "./model/types";
import avatar1 from "@shared/assets/images/avatar-1.png";
import avatar2 from "@shared/assets/images/avatar-2.png";
import avatar3 from "@shared/assets/images/avatar-3.png";

export const mockContacts: User[] = [
  {
    id: 1,
    name: "Настя Иванова",
    email: "ivan@example.com",
    avatar: avatar1,
  },
  {
    id: 2,
    name: "Мария Смирнова",
    email: "maria@example.com",
    avatar: avatar2,
  },
  {
    id: 3,
    name: "Кристина Петрова",
    email: "petr@example.com",
    avatar: avatar3,
  },
];
