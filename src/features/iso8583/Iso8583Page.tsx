import {
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import PageHeader from "../../shared/components/PageHeader";

const parsedFields = [
  {
    field: "MTI",
    value: "0200",
    description: "Financial transaction request",
  },
  {
    field: "DE2",
    value: "411111******1111",
    description: "Primary account number",
  },
  {
    field: "DE4",
    value: "000000012000",
    description: "Transaction amount",
  },
  {
    field: "DE11",
    value: "123456",
    description: "System trace audit number",
  },
  {
    field: "DE39",
    value: "00",
    description: "Response code",
  },
];

export default function Iso8583Page() {
  return (
    <>
      <PageHeader
        title="ISO8583 Viewer"
        subtitle="Phase 2 preview: raw message and parsed data elements."
      />

      <Grid
        container
        spacing={3}
      >
        <Grid size={{ xs: 12, md: 5 }}>
          <Card>
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Raw Message
              </Typography>

              <Typography
                component="pre"
                sx={{
                  m: 0,
                  p: 2,
                  bgcolor: "#111827",
                  color: "#f9fafb",
                  borderRadius: 1,
                  overflowX: "auto",
                }}
              >
                {"MTI=0200\nDE2=4111111111111111\nDE4=12000\nDE11=123456"}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Parsed Fields
              </Typography>

              <Stack spacing={2}>
                {parsedFields.map((field) => (
                  <Stack
                    key={field.field}
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={{ justifyContent: "space-between" }}
                  >
                    <Typography sx={{ fontWeight: 700 }}>
                      {field.field}
                    </Typography>
                    <Typography>{field.value}</Typography>
                    <Typography color="text.secondary">
                      {field.description}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}
