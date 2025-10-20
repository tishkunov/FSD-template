import { Avatar } from "../../base/Avatar/Avatar";
import styles from "./Contact.module.css";

type Props = {
  avatar: string | undefined;
  name: string;
  isSelected?: boolean;
  onClick?: () => void;
};

export const Contact: React.FC<Props> = ({
  avatar,
  name,
  isSelected,
  onClick,
}) => (
  <div
    className={`${styles.contactAvatar} ${isSelected ? styles.selected : ""}`}
    onClick={onClick}
  >
    <Avatar src={avatar} alt={name} size="medium" />
    <div>{name}</div>
  </div>
);
