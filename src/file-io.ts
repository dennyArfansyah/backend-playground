import { readFile, writeFile } from "node:fs/promises";

type Expense = { id: number; title: string; amount: number };

const FILE = "expenses.json";

async function loadExpenses(): Promise<Expense[]> {
  try {
    const text = await readFile(FILE, "utf-8");
    return JSON.parse(text);
  } catch {
    return [];
  }
}

async function saveExpenses(expenses: Expense[]): Promise<void> {
  await writeFile(FILE, JSON.stringify(expenses, null, 2));
}

async function main() {
  const expenses = await loadExpenses();

  expenses.push({
    id: expenses.length + 1,
    title: "Thai Tea",
    amount: 30000,
  });

  await saveExpenses(expenses);
  console.log(expenses);
}

main();