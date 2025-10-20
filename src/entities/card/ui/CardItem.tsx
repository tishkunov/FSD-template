import { Card } from "../model/types";
import { formatCardNumber } from "../lib/formatCardNumber";

export const CardItem = ({ card }: { card: Card }) => (
  <div>
    <span>{formatCardNumber(card.number)}</span>
    <span>{card.holder}</span>
    <span>{card.balance}</span>
    <span>{card.type}</span>
  </div>
);
