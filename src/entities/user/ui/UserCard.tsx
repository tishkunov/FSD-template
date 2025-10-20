import { User } from "../model/types";

export const UserCard = ({ user }: { user: User }) => {
  return (
    <div>
      {user.avatar && <img src={user.avatar} alt={user.name} width={40} height={40} />}
      <div>{user.name}</div>
      <div>{user.email}</div>
    </div>
  );
};
