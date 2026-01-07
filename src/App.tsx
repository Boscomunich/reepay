import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { transactions, type Transaction } from "./libs/data";

// Status badge component
const StatusBadge = ({ status }: { status: Transaction["status"] }) => {
  const variant = {
    Success: "default",
    Failed: "destructive",
    Pending: "secondary",
  } as const;

  return <Badge variant={variant[status]}>{status}</Badge>;
};

// Format date
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Format currency
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function TransactionsPage() {
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");

  // Filter and sort transactions
  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    // Filter by status
    if (selectedStatus !== "All") {
      filtered = filtered.filter(
        (transaction) => transaction.status === selectedStatus
      );
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return b.amount - a.amount;
      }
    });

    return filtered;
  }, [selectedStatus, sortBy]);

  // Status options
  const statusOptions = ["All", "Success", "Failed", "Pending"];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-600 mt-2">
            View and manage your transaction history
          </p>
        </div>

        {/* Filters Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
            <CardDescription>
              Filter transactions by status and sort by date or amount
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Status Filter - Dropdown Menu Version */}
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Filter by Status
                </label>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedStatus === "All" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedStatus("All")}
                  >
                    All
                  </Button>
                  <Button
                    variant={
                      selectedStatus === "Success" ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setSelectedStatus("Success")}
                  >
                    Success
                  </Button>
                  <Button
                    variant={
                      selectedStatus === "Failed" ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setSelectedStatus("Failed")}
                  >
                    Failed
                  </Button>
                  <Button
                    variant={
                      selectedStatus === "Pending" ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setSelectedStatus("Pending")}
                  >
                    Pending
                  </Button>
                </div>
              </div>

              {/* Alternative: Select Component for Status Filter */}
              <div className="sm:hidden">
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Status Filter
                </label>
                <Select
                  value={selectedStatus}
                  onValueChange={setSelectedStatus}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort Options */}
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Sort By
                </label>
                <div className="flex gap-2">
                  <Button
                    variant={sortBy === "date" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSortBy("date")}
                  >
                    Date
                  </Button>
                  <Button
                    variant={sortBy === "amount" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSortBy("amount")}
                  >
                    Amount
                  </Button>
                </div>
              </div>

              {/* Reset Filter Button */}
              <div className="flex items-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSelectedStatus("All");
                    setSortBy("date");
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transaction Count Summary */}
        <div className="mb-4 flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Showing {filteredTransactions.length} of {transactions.length}{" "}
            transactions
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-xs text-gray-600">Success</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-xs text-gray-600">Failed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-xs text-gray-600">Pending</span>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-45">Transaction ID</TableHead>
                  <TableHead className="text-right">Amount (₦)</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">
                        <span className="font-mono text-sm">
                          {transaction.id}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        {formatCurrency(transaction.amount)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={transaction.status} />
                      </TableCell>
                      <TableCell className="text-right text-gray-600">
                        {formatDate(transaction.date)}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center py-8 text-gray-500"
                    >
                      No transactions found with the selected filters
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-700">
                  Successful Transactions
                </h3>
                <p className="text-2xl font-bold text-green-800 mt-2">
                  {transactions.filter((t) => t.status === "Success").length}
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <h3 className="font-semibold text-red-700">
                  Failed Transactions
                </h3>
                <p className="text-2xl font-bold text-red-800 mt-2">
                  {transactions.filter((t) => t.status === "Failed").length}
                </p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-semibold text-yellow-700">
                  Pending Transactions
                </h3>
                <p className="text-2xl font-bold text-yellow-800 mt-2">
                  {transactions.filter((t) => t.status === "Pending").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Showing data from {new Date().getFullYear()} transactions</p>
        </div>
      </div>
    </div>
  );
}
