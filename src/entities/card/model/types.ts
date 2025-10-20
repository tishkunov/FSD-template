import { CardType } from "@shared/types/card";

export interface Card {
  id: number;
  number: string;
  holder: string;
  balance: number;
  type: CardType;
  date?: string;
}

export interface RawCard {
  id: string;
  number: string;
  balance: number;
  currency?: string;
  type: string;
  date: Date;
  name?: string;
  holder?: string;
}
