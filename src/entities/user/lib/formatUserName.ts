import { User } from "../model/types";

export function formatUserName(user: User): string {
  return `${user.name} (${user.email})`;
}
