import Fastify from 'fastify';
import { readFile } from 'node:fs/promises';

type Expense = { id: number; title: string; amount: number };

async function loadExpenses(): Promise<Expense[]> {
  try {
    const text = await readFile('expenses.json', 'utf-8');
    return JSON.parse(text);
  } catch {
    return [];
  }
}

const fastify = Fastify({ logger: true });

fastify.get('/health', async () => {
  return { status: 'ok' };
});

fastify.get('/expenses', async () => {
  return await loadExpenses();
});

async function main() {
    const PORT = Number(process.env.PORT) || 3000;
    await fastify.listen({ port: PORT });
    console.log(`Server is running on http://localhost:${PORT}`);
}
