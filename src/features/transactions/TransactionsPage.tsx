import { useMemo, useState } from "react";
import {
  Box,
  MenuItem,
  Paper,
  Select,
  Stack,
  TablePagination,
  TextField,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";

import DataTable, {
  type DataTableColumn,
} from "../../shared/components/DataTable";
import PageHeader from "../../shared/components/PageHeader";
import StatusChip from "../../shared/components/StatusChip";
import {
  TransactionStatus,
  type Transaction,
  type TransactionStatus as TransactionStatusType,
} from "../../shared/types/transaction";
import { getTransactions } from "./api/transaction.api";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

const statusOptions = [
  "ALL",
  TransactionStatus.APPROVED,
  TransactionStatus.DECLINED,
  TransactionStatus.AUTHORIZED,
  TransactionStatus.CAPTURED,
] as const;

type StatusFilter = (typeof statusOptions)[number];

const columns: DataTableColumn<Transaction>[] = [
  {
    key: "stan",
    label: "STAN",
    render: (transaction) => transaction.stan,
  },
  {
    key: "cardNumber",
    label: "Card",
    render: (transaction) => transaction.cardNumber,
  },
  {
    key: "merchantName",
    label: "Merchant",
    render: (transaction) => transaction.merchantName,
  },
  {
    key: "amount",
    label: "Amount",
    align: "right",
    render: (transaction) =>
      currencyFormatter.format(transaction.amount),
  },
  {
    key: "status",
    label: "Status",
    render: (transaction) => (
      <StatusChip status={transaction.status} />
    ),
  },
  {
    key: "responseCode",
    label: "RC",
    align: "center",
    render: (transaction) => transaction.responseCode,
  },
  {
    key: "createdAt",
    label: "Created",
    render: (transaction) =>
      dateTimeFormatter.format(new Date(transaction.createdAt)),
  },
];

export default function TransactionsPage() {
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState<StatusFilter>("ALL");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ["transactions"],
    queryFn: getTransactions,
  });

  const filteredTransactions = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesStatus =
        status === "ALL" ||
        transaction.status === (status as TransactionStatusType);
      const matchesKeyword =
        normalizedKeyword.length === 0 ||
        transaction.stan.toLowerCase().includes(normalizedKeyword) ||
        transaction.cardNumber.toLowerCase().includes(normalizedKeyword) ||
        transaction.merchantName
          .toLowerCase()
          .includes(normalizedKeyword);

      return matchesStatus && matchesKeyword;
    });
  }, [keyword, status, transactions]);

  const pagedTransactions = filteredTransactions.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const handleStatusChange = (event: SelectChangeEvent) => {
    setStatus(event.target.value as StatusFilter);
    setPage(0);
  };

  return (
    <>
      <PageHeader
        title="Transactions"
        subtitle="Search, filter and review gateway transaction activity."
      />

      <Paper sx={{ p: 2, mb: 2 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          sx={{
            alignItems: { xs: "stretch", md: "center" },
          }}
        >
          <TextField
            label="Search STAN, card or merchant"
            value={keyword}
            onChange={(event) => {
              setKeyword(event.target.value);
              setPage(0);
            }}
            size="small"
            sx={{ minWidth: { md: 320 } }}
          />

          <Select
            value={status}
            onChange={handleStatusChange}
            size="small"
            sx={{ minWidth: 180 }}
          >
            {statusOptions.map((option) => (
              <MenuItem
                key={option}
                value={option}
              >
                {option === "ALL" ? "All statuses" : option}
              </MenuItem>
            ))}
          </Select>

          <Box sx={{ flexGrow: 1 }} />

          <Typography color="text.secondary">
            {isLoading
              ? "Loading transactions..."
              : `${filteredTransactions.length} results`}
          </Typography>
        </Stack>
      </Paper>

      <DataTable
        columns={columns}
        rows={pagedTransactions}
        getRowKey={(transaction) => transaction.id}
        emptyMessage="No transactions match the current filters."
      />

      <TablePagination
        component="div"
        count={filteredTransactions.length}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
        onPageChange={(_event, nextPage) => {
          setPage(nextPage);
        }}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(Number(event.target.value));
          setPage(0);
        }}
      />
    </>
  );
}
