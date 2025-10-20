import { useSelector } from "react-redux";
import { selectCards, selectIsCardsLoading } from "./selectors";

export function useCards() {
  const cards = useSelector(selectCards);
  const isLoading = useSelector(selectIsCardsLoading);
  return { cards, isLoading };
}
