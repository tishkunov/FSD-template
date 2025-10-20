import { User } from "@entities/user";
import { Contact } from "@/shared/ui/data-display/Contact/Contact";
import styles from "./ContactList.module.css";
import { useCallback } from "react";

type Props = {
  contacts: User[];
  onSelect: (user: User) => void;
  selectedId?: number | null;
};

export const ContactList: React.FC<Props> = ({
  contacts,
  onSelect,
  selectedId,
}) => {
  const handleSelect = useCallback(
    (user: User) => {
      onSelect(user);
    },
    [onSelect]
  );
  return (
    <div className={styles.contactList}>
      {contacts.map((user) => (
        <Contact
          key={user.id}
          avatar={user.avatar}
          name={user.name}
          isSelected={user.id === selectedId}
          onClick={() => handleSelect(user)}
        />
      ))}
    </div>
  );
};
