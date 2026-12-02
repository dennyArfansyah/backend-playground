import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";

type Expense = { id: number; title: string; amount: number };

async function loadExpenses(): Promise<Expense[]> {
  try {
    const text = await readFile("expenses.json", "utf-8");
    return JSON.parse(text);
  } catch {
    return [];
  }
}

const PORT = Number(process.env.PORT) || 3000;

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (req.method === "GET" && req.url === "/expenses") {
    const expenses = await loadExpenses();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(expenses));
    return;
  }

  if (req.method === "GET" && req.url === "/slow-blocking") {
    const end = Date.now() + 10000; // 5 seconds
    while (Date.now() < end) {
      // Simulate slow operation
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "blocking selesai" }));
    return;
  }

  if (req.method === "GET" && req.url === "/slow-async") {
    await sleep(10000); // 10 seconds
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Async operation completed" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}); 

