import { RootState } from "@/shared/types";

export const selectCards = (state: RootState) => state.cards.items;
export const selectIsCardsLoading = (state: RootState) => state.cards.isLoading;
