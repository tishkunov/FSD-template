import { TransactionType } from "@/shared/constants/transaction-status";
import { CurrencyDollarIcon, ArrowDownIcon, ArrowUpIcon, ShoppingBagIcon, UserIcon } from '@heroicons/react/24/outline';

type Props = { type: TransactionType; icon?: string };

export const TransactionTypeIcon: React.FC<Props> = ({ type, icon }) => {
  if (icon === 'coffee') return <ShoppingBagIcon width={20} />;
  if (icon === 'salary') return <ArrowDownIcon width={20} />;
  if (icon === 'shop') return <ShoppingBagIcon width={20} />;
  if (type === 'income') return <ArrowDownIcon width={20} color="green" />;
  if (type === 'expense') return <ArrowUpIcon width={20} color="red" />;
  return <CurrencyDollarIcon width={20} />;
};
