import { useSelector } from "react-redux";
import { selectUser, selectIsUserLoading } from "./selectors";

export function useUser() {
  const user = useSelector(selectUser);
  const isLoading = useSelector(selectIsUserLoading);
  return { user, isLoading };
}
