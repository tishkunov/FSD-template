import { useSendMoney } from "../model/hooks";
import { validateAmount } from "../lib/validators";
import { Button } from "@/shared/ui/base/Button/Button";
import { Input } from "@/shared/ui/forms/Input/Input";
import { useState } from "react";

export const SendMoneyForm = () => {
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const { handleSend, loading, status, reset } = useSendMoney();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateAmount(Number(amount))) {
      handleSend(Number(to), Number(amount));
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <Input
        type="number"
        placeholder="ID получателя"
        value={to}
        onChange={(e) => setTo(e.target.value)}
      />
      <Input
        type="number"
        placeholder="Сумма"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <Button type="submit" disabled={loading}>
        Отправить
      </Button>
      {status === "success" && <div>Успешно!</div>}
      {status === "error" && <div>Ошибка!</div>}

      {(status === "success" || status === "error") && (
        <Button type="button" onClick={reset}>
          Сбросить
        </Button>
      )}
    </form>
  );
};
