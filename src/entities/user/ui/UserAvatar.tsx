import { User } from "../model/types";

export const UserAvatar = ({ user }: { user: User }) => (
  <img src={user.avatar} alt={user.name} width={40} height={40} />
);
