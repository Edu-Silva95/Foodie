import fs from 'node:fs/promises';

import bodyParser from 'body-parser';
import express from 'express';

const app = express();

app.use(bodyParser.json());
app.use(express.static('public'));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.get('/meals', async (req, res) => {
  const meals = await fs.readFile('./data/available-meals.json', 'utf8');
  res.json(JSON.parse(meals));
});

app.get('/orders', async (req, res) => {
  try {
    const ordersRaw = await fs.readFile('./data/orders.json', 'utf8');
    const orders = JSON.parse(ordersRaw);

    let fileDate = null;
    try {
      const stats = await fs.stat('./data/orders.json');
      fileDate = stats.mtime.toISOString();
    } catch (err) {
      fileDate = new Date().toISOString();
    }

    const normalized = orders.map((o) => {
      const items = Array.isArray(o.items) ? o.items : [];
      const total = items.reduce((s, it) => s + Number(it.price) * (it.quantity || 1), 0);
      return {
        ...o,
        date: o.date ?? fileDate,
        total: typeof o.total !== 'undefined' ? o.total : total.toFixed(2),
        mealName: o.mealName ?? (items[0] ? items[0].name : null),
      };
    });

    res.json(normalized);
  } catch (err) {
    // If orders.json can't be read, return an empty array
    res.json([]);
  }
});

app.post('/orders', async (req, res) => {
  const orderData = req.body.order;

  if (orderData === null || orderData.items === null || orderData.items.length === 0) {
    return res
      .status(400)
      .json({ message: 'Missing data.' });
  }

  if (
    orderData.customer.email === null ||
    !orderData.customer.email.includes('@') ||
    orderData.customer.name === null ||
    orderData.customer.name.trim() === '' ||
    orderData.customer.street === null ||
    orderData.customer.street.trim() === '' ||
    orderData.customer['postal-code'] === null ||
    orderData.customer['postal-code'].trim() === '' ||
    orderData.customer.city === null ||
    orderData.customer.city.trim() === ''
  ) {
    return res.status(400).json({
      message:
        'Missing data: Email, name, street, postal code or city is missing.',
    });
  }

  const newOrder = {
    ...orderData,
    id: (Math.random() * 1000).toString(),
  };
  const orders = await fs.readFile('./data/orders.json', 'utf8');
  const allOrders = JSON.parse(orders);
  const items = Array.isArray(newOrder.items) ? newOrder.items : [];
  const total = items.reduce((s, it) => s + Number(it.price) * (it.quantity || 1), 0);
  newOrder.date = new Date().toISOString();
  newOrder.total = total.toFixed(2);
  newOrder.mealName = items[0] ? items[0].name : null;

  allOrders.push(newOrder);
  await fs.writeFile('./data/orders.json', JSON.stringify(allOrders));
  res.status(201).json({ message: 'Order created!' });
});

app.use((req, res) => {
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  res.status(404).json({ message: 'Not found' });
});

app.listen(3000);
