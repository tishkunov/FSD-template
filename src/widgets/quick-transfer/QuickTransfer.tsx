import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/shared/types";
import { fetchContacts } from "@entities/user/contactsSlice";
import { sendMoney, resetStatus } from "@features/send-money/model/slice";
import { useCallback, useEffect, useState } from "react";
import { ContactList } from "@/entities/user/ui/ContactList/ContactList";
import { Input } from "@/shared/ui/forms/Input/Input";
import { Button } from "@/shared/ui/base/Button/Button";
import styles from "./QuickTransfer.module.css";
import { RequestStatus } from "@/shared/constants/request-status";
import { useTranslation } from "react-i18next";
import { User } from "@/entities/user";
import transferLogo from "@shared/assets/icons/transferIcon.svg";

export const QuickTransfer: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items: contacts, loading } = useSelector(
    (state: RootState) => state.contacts
  );
  const { status, loading: sending } = useSelector(
    (state: RootState) => state.sendMoney
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [amount, setAmount] = useState("");

  const { t } = useTranslation();
  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  useEffect(() => {
    if (status === RequestStatus.SUCCESS) {
      setAmount("");
      const timer = setTimeout(() => dispatch(resetStatus()), 2000);
      return () => clearTimeout(timer);
    }
  }, [status, dispatch]);

  const handleSelect = useCallback((user: User) => {
    setSelected(user.id);
  }, []);

  const handleSend = useCallback(() => {
    if (!selected || !amount) return;
    dispatch(sendMoney({ to: selected, amount: Number(amount) }));
  }, [dispatch, selected, amount]);

  return (
    <div>
      {loading && <div>Загрузка...</div>}
      <ContactList
        contacts={contacts}
        onSelect={handleSelect}
        selectedId={selected || null}
      />
      <div className={styles.quickTransfer}>
        <Input
          type="number"
          placeholder="Сумма"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <Button onClick={handleSend} disabled={!selected || !amount || sending}>
          <img src={transferLogo} alt="Перевод" />
        </Button>
      </div>
      {status === RequestStatus.SUCCESS && (
        <div className={styles.successMessage}>{t("Успешно!")}</div>
      )}
      {status === RequestStatus.ERROR && (
        <div className={styles.errorMessage}>{t("Ошибка")}</div>
      )}
    </div>
  );
};
