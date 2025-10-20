import { CardsPanel } from "@widgets/cards-panel/CardsPanel";
import { TransactionsPanel } from "@widgets/transactions-panel/TransactionsPanel";
import { QuickTransfer } from "@widgets/quick-transfer/QuickTransfer";
import styles from "@app/styles/index.module.css";
import { BalanceHistory } from "@widgets/balance-history";
import { ExpensesStatistics } from "@/widgets/expense-statistics";
import { ViewTransactions } from "@/features/view-transactions/ViewTransactions";
import { ViewBalance } from "@/features/view-balance/ui/ViewBalance";

const MainPage: React.FC = () => (
  <div className={styles.mainPage}>
    <div className={styles.leftCol}>
      <section className={styles.sectionCards}>
        <h3 className={styles.sectionTitle}>Мои карты</h3>
        <CardsPanel />
      </section>
      <section className={styles.section}>
        <div className={styles.sectionTitle}>Транзакции</div>
        <TransactionsPanel />
      </section>
    </div>
    <div className={styles.rightCol}>
      <section className={styles.section}>
        <div className={styles.sectionTitle}>Быстрый перевод</div>
        <QuickTransfer />
      </section>
      <section className={styles.section}>
        <div className={styles.sectionTitle}>История баланса</div>
        <BalanceHistory />
    </section>
    </div>

    <section className={styles.section}>
      <div className={styles.sectionTitle}>Статистика расходов</div>
      <ExpensesStatistics />
    </section>
    
  </div>
);

export default MainPage;
