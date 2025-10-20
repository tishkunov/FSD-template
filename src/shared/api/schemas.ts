import { schema } from "normalizr";

export const userSchema = new schema.Entity("users");
export const transactionSchema = new schema.Entity("transactions", {
  user: userSchema,
});
export const transactionsListSchema = [transactionSchema];
