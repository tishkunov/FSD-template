import { Card } from "../model/types";
import { CardItem } from "./CardItem";

export const CardList = ({ cards }: { cards: Card[] }) => (
  <div>
    {cards.map((card) => (
      <CardItem key={card.id} card={card} />
    ))}
  </div>
);
