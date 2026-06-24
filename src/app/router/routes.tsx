import DashboardPage from "../../features/dashboard/DashboardPage";
import TransactionsPage from "../../features/transactions/TransactionsPage";
import CardsPage from "../../features/cards/CardsPage";
import Iso8583Page from "../../features/iso8583/Iso8583Page";
import PaymentPage from "../../features/payments/PaymentPage";

export const routes = [
  {
    path: "/dashboard",
    element: <DashboardPage />,
  },
  {
    path: "/transactions",
    element: <TransactionsPage />,
  },
  {
    path: "/payments",
    element: <PaymentPage />,
  },
  {
    path: "/cards",
    element: <CardsPage />,
  },
  {
    path: "/iso8583",
    element: <Iso8583Page />,
  },
];
