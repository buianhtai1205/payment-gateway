import { zodResolver } from "@hookform/resolvers/zod";
import PaymentIcon from "@mui/icons-material/Payment";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";

import PageHeader from "../../shared/components/PageHeader";
import StatusChip from "../../shared/components/StatusChip";
import { createTransaction } from "../transactions/api/transaction.api";

const paymentSchema = z.object({
  cardNumber: z
    .string()
    .min(12, "Card number must have at least 12 digits")
    .max(19, "Card number must have at most 19 digits")
    .regex(/^[0-9 ]+$/, "Card number can only contain digits"),
  expiry: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/[0-9]{2}$/, "Use MM/YY format"),
  cvv: z
    .string()
    .regex(/^[0-9]{3,4}$/, "CVV must be 3 or 4 digits"),
  amount: z.coerce
    .number()
    .positive("Amount must be greater than 0")
    .max(10000, "Amount is too large for the simulator"),
  currency: z.enum(["USD", "VND"]),
  merchantName: z
    .string()
    .min(2, "Merchant name is required")
    .max(80, "Merchant name is too long"),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;
type PaymentFormInput = z.input<typeof paymentSchema>;

const defaultValues: PaymentFormValues = {
  cardNumber: "4111111111111111",
  expiry: "12/29",
  cvv: "123",
  amount: 120,
  currency: "USD",
  merchantName: "Demo Merchant",
};

export default function PaymentPage() {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormInput, unknown, PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues,
  });

  const mutation = useMutation({
    mutationFn: createTransaction,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["transactions"],
      });
    },
  });

  const onSubmit = (values: PaymentFormValues) => {
    mutation.mutate({
      cardNumber: values.cardNumber,
      amount: values.amount,
      currency: values.currency,
      merchantName: values.merchantName,
    });
  };

  return (
    <>
      <PageHeader
        title="Payment Simulator"
        subtitle="Create a mock card payment and push it into transaction history."
      />

      <Grid
        container
        spacing={3}
      >
        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <Stack
                component="form"
                spacing={2}
                onSubmit={handleSubmit(onSubmit)}
              >
                <TextField
                  label="Card number"
                  {...register("cardNumber")}
                  error={Boolean(errors.cardNumber)}
                  helperText={errors.cardNumber?.message}
                />

                <Grid
                  container
                  spacing={2}
                >
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Expiry"
                      placeholder="MM/YY"
                      {...register("expiry")}
                      error={Boolean(errors.expiry)}
                      helperText={errors.expiry?.message}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="CVV"
                      type="password"
                      {...register("cvv")}
                      error={Boolean(errors.cvv)}
                      helperText={errors.cvv?.message}
                    />
                  </Grid>
                </Grid>

                <Grid
                  container
                  spacing={2}
                >
                  <Grid size={{ xs: 12, sm: 8 }}>
                    <TextField
                      fullWidth
                      label="Amount"
                      type="number"
                      {...register("amount")}
                      error={Boolean(errors.amount)}
                      helperText={errors.amount?.message}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 4 }}>
                    <TextField
                      fullWidth
                      select
                      label="Currency"
                      defaultValue={defaultValues.currency}
                      {...register("currency")}
                      error={Boolean(errors.currency)}
                      helperText={errors.currency?.message}
                    >
                      <MenuItem value="USD">USD</MenuItem>
                      <MenuItem value="VND">VND</MenuItem>
                    </TextField>
                  </Grid>
                </Grid>

                <TextField
                  label="Merchant"
                  {...register("merchantName")}
                  error={Boolean(errors.merchantName)}
                  helperText={errors.merchantName?.message}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  startIcon={<PaymentIcon />}
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Processing" : "Pay Now"}
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Card>
            <CardContent>
              <Stack spacing={2}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700 }}
                >
                  Simulator Rules
                </Typography>

                <Typography color="text.secondary">
                  Amounts up to 500 are approved. Larger amounts are
                  declined unless the card ends with 1111.
                </Typography>

                {mutation.data ? (
                  <Alert
                    severity={
                      mutation.data.responseCode === "00"
                        ? "success"
                        : "error"
                    }
                  >
                    <Stack spacing={1}>
                      <Typography sx={{ fontWeight: 700 }}>
                        STAN {mutation.data.stan}
                      </Typography>

                      <StatusChip status={mutation.data.status} />

                      <Typography>
                        Response code {mutation.data.responseCode}
                      </Typography>
                    </Stack>
                  </Alert>
                ) : null}

                {mutation.isError ? (
                  <Alert severity="error">
                    Payment could not be processed.
                  </Alert>
                ) : null}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
