import {
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import PageHeader from "../../shared/components/PageHeader";

const cards = [
  {
    id: "card-1",
    cardholder: "Tran Nguyen",
    cardNumber: "**** **** **** 1111",
    balance: "$2,450.00",
    status: "Active",
  },
  {
    id: "card-2",
    cardholder: "Mai Le",
    cardNumber: "**** **** **** 2222",
    balance: "$180.00",
    status: "Low balance",
  },
  {
    id: "card-3",
    cardholder: "Demo Corporate",
    cardNumber: "**** **** **** 3333",
    balance: "$8,900.00",
    status: "Active",
  },
];

export default function CardsPage() {
  return (
    <>
      <PageHeader
        title="Cards"
        subtitle="Mock card accounts available for simulator testing."
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Cardholder</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Card Number</TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: 700 }}
              >
                Balance
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {cards.map((card) => (
              <TableRow
                key={card.id}
                hover
              >
                <TableCell>{card.cardholder}</TableCell>
                <TableCell>{card.cardNumber}</TableCell>
                <TableCell align="right">{card.balance}</TableCell>
                <TableCell>
                  <Stack direction="row">
                    <Chip
                      label={card.status}
                      color={
                        card.status === "Active" ? "success" : "warning"
                      }
                      size="small"
                      variant="outlined"
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
