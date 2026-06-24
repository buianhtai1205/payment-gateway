import type { ReactNode } from "react";
import { Stack, Typography } from "@mui/material";

interface Props {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export default function PageHeader({
  title,
  subtitle,
  action,
}: Props) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        mb: 3,
      }}
    >
      <Stack spacing={0.5}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 700 }}
        >
          {title}
        </Typography>

        {subtitle ? (
          <Typography color="text.secondary">
            {subtitle}
          </Typography>
        ) : null}
      </Stack>

      {action}
    </Stack>
  );
}
