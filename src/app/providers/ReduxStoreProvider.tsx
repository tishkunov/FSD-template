import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { userReducer } from "@entities/user/model/slice";
import cardReducer from "@entities/card/cardSlice";
import transactionReducer from "@entities/transaction/transactionSlice";
import contactsReducer from "@entities/user/contactsSlice";
import sendMoneyReducer from '@features/send-money/model/slice'

export const store = configureStore({
  reducer: {
    user: userReducer,
    cards: cardReducer,
    transactions: transactionReducer,
    contacts: contactsReducer,
    sendMoney: sendMoneyReducer,
  },
});

export const ReduxStoreProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => <Provider store={store}>{children}</Provider>;
