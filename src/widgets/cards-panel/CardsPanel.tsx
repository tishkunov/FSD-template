import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/shared/types";
import { fetchCards } from "@entities/card/cardSlice";
import { Card } from "@/shared/ui/base/Card/Card";
import styles from "./CardsPanel.module.css";
import chip from "@shared/assets/icons/chip-card.png";
import mastercardIcon from "@shared/assets/icons/mastercard.png";

export const CardsPanel: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    items: cards,
    loading,
    error,
  } = useSelector((state: RootState) => state.cards);

  useEffect(() => {
    dispatch(fetchCards());
  }, [dispatch]);

  return (
    <div className={styles.cardsPanel}>
      {loading && <div>Загрузка...</div>}
      {error && <div className={styles.errorMessage}>{error}</div>}
      <div className={styles.cards}>
        {cards.map((card) => (
          <Card key={card.id} hoverable>
            <div className={styles.card}>
              <div className={styles.moneyChipSection}>
                <p>$ {card.balance}</p>
                <img
                  src={chip}
                  className={styles.chipCard}
                  alt="Чип от карты"
                />
              </div>
              <div className={styles.nameDateSection}>
                <p className={styles.cardHolder}>{card.holder}</p>
                <p className={styles.cardDate}>{card.date}</p>
              </div>
            </div>

            <div className={styles.cardNumberSection}>
              <p className={styles.cardNumber}>{card.number}</p>
              <img
                className={styles.mastercardImg}
                src={mastercardIcon}
                alt="Мастеркард"
              />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
