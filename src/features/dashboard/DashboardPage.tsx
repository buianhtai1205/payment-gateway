import { Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

import PageHeader from "../../shared/components/PageHeader";
import SummaryCard from "../../shared/components/SummaryCard";
import { getTransactions } from "../transactions/api/transaction.api";
import { TransactionStatus } from "../../shared/types/transaction";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function DashboardPage() {
  const { data: transactions = [] } = useQuery({
    queryKey: ["transactions"],
    queryFn: getTransactions,
  });

  const totalTransactions = transactions.length;
  const approvedTransactions = transactions.filter(
    (transaction) => transaction.status === TransactionStatus.APPROVED,
  ).length;
  const declinedTransactions = transactions.filter(
    (transaction) => transaction.status === TransactionStatus.DECLINED,
  ).length;
  const totalVolume = transactions.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );
  const approvalRate =
    totalTransactions === 0
      ? 0
      : Math.round((approvedTransactions / totalTransactions) * 100);
  const declinedRate =
    totalTransactions === 0
      ? 0
      : Math.round((declinedTransactions / totalTransactions) * 100);

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Today payment activity from the mock gateway."
      />

      <Grid
        container
        spacing={3}
      >
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SummaryCard
            title="Transactions"
            value={totalTransactions.toLocaleString("en-US")}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SummaryCard
            title="Volume"
            value={currencyFormatter.format(totalVolume)}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SummaryCard
            title="Approved"
            value={`${approvalRate}%`}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SummaryCard
            title="Declined"
            value={`${declinedRate}%`}
          />
        </Grid>
      </Grid>
    </>
  );
}
