// Splitwise-like expense splitting app types

export interface Friend {
  id: string;
  name: string;
  email?: string;
}

export interface Group {
  id: string;
  name: string;
  members: string[]; // friend IDs
  createdAt: string;
}

export interface ExpenseSplit {
  friendId: string;
  amount: number; // how much this friend owes
}

export interface Expense {
  id: string;
  groupId: string;
  description: string;
  paidBy: string; // friend ID who paid
  amount: number;
  splits: ExpenseSplit[]; // who owes what
  createdAt: string;
}

export interface Balance {
  friendId: string;
  netBalance: number; // positive = owed money, negative = owes money
}

export interface SimplifiedDebt {
  from: string; // friend ID who owes
  to: string; // friend ID who is owed
  amount: number;
}

export interface SplitwiseData {
  friends: Friend[];
  groups: Group[];
  expenses: Expense[];
}
