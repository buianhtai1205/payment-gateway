import { Chip } from "@mui/material";

import {
  TransactionStatus,
  type TransactionStatus as TransactionStatusType,
} from "../types/transaction";

interface Props {
  status: TransactionStatusType;
}

const statusConfig: Record<
  TransactionStatusType,
  {
    color: "success" | "error" | "warning" | "info";
    label: string;
  }
> = {
  [TransactionStatus.APPROVED]: {
    color: "success",
    label: "Approved",
  },
  [TransactionStatus.DECLINED]: {
    color: "error",
    label: "Declined",
  },
  [TransactionStatus.AUTHORIZED]: {
    color: "warning",
    label: "Authorized",
  },
  [TransactionStatus.CAPTURED]: {
    color: "info",
    label: "Captured",
  },
};

export default function StatusChip({ status }: Props) {
  const config = statusConfig[status];

  return (
    <Chip
      label={config.label}
      color={config.color}
      size="small"
      variant="outlined"
      sx={{
        minWidth: 88,
        fontWeight: 600,
      }}
    />
  );
}
