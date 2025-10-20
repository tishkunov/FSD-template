import { RootState } from "@/shared/types";

export const selectUser = (state: RootState) => state.user.data;
export const selectUserName = (state: RootState) => state.user.data?.name;
export const selectIsUserLoading = (state: RootState) => state.user.isLoading;
