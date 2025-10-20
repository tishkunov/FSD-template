import { useDispatch, useSelector } from 'react-redux';
import { sendMoney, resetStatus } from './slice';

export function useSendMoney() {
  const dispatch = useDispatch();
  const status = useSelector((state: any) => state.sendMoney.status);
  const loading = useSelector((state: any) => state.sendMoney.loading);

  const handleSend = (to: number, amount: number) => {
    dispatch<any>(sendMoney({ to, amount }));
  };

  return { status, loading, handleSend, reset: () => dispatch(resetStatus()) };
}
