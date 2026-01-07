export type Transaction = {
  id: string;
  amount: number;
  status: "Success" | "Failed" | "Pending";
  date: string;
};

export const transactions: Transaction[] = [
  {
    id: "TXN-1001",
    amount: 25000,
    status: "Success",
    date: "2025-01-01T09:10:00Z",
  },
  {
    id: "TXN-1002",
    amount: 7800,
    status: "Pending",
    date: "2025-01-01T11:45:00Z",
  },
  {
    id: "TXN-1003",
    amount: 150000,
    status: "Failed",
    date: "2025-01-01T14:20:00Z",
  },
  {
    id: "TXN-1004",
    amount: 42000,
    status: "Success",
    date: "2025-01-02T08:30:00Z",
  },
  {
    id: "TXN-1005",
    amount: 9900,
    status: "Pending",
    date: "2025-01-02T10:15:00Z",
  },
  {
    id: "TXN-1007",
    amount: 31000,
    status: "Failed",
    date: "2025-01-02T16:05:00Z",
  },
  {
    id: "TXN-1008",
    amount: 5400,
    status: "Success",
    date: "2025-01-03T09:40:00Z",
  },
  {
    id: "TXN-1009",
    amount: 88000,
    status: "Pending",
    date: "2025-01-03T12:25:00Z",
  },
  {
    id: "TXN-1011",
    amount: 22000,
    status: "Failed",
    date: "2025-01-04T09:00:00Z",
  },
  {
    id: "TXN-1013",
    amount: 98000,
    status: "Success",
    date: "2025-01-04T13:15:00Z",
  },
];
