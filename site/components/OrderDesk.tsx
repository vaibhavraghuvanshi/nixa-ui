import { useState, type FormEvent } from 'react';
import {
  Badge,
  Button,
  DataTable,
  DatePicker,
  Input,
  NumberInput,
  Select,
  StatCard,
  Switch,
  useToast,
  type DataTableColumn,
} from '../../src';
import styles from './OrderDesk.module.css';

interface Order {
  id: string;
  customer: string;
  item: string;
  quantity: number;
  pickup: Date;
  paid: boolean;
}

const prices: Record<string, number> = {
  'Rye loaf': 7,
  'Almond croissant': 4,
  'Plum tart': 26,
  'Seeded rolls': 2,
};

const inDays = (days: number) => {
  const date = new Date();
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
};
const dateFormat = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' });
const total = ({ item, quantity }: Order) => prices[item] * quantity;

const firstOrders: Order[] = [
  {
    id: '1',
    customer: 'Amara Osei',
    item: 'Plum tart',
    quantity: 2,
    pickup: inDays(1),
    paid: true,
  },
  {
    id: '2',
    customer: 'Jonas Weber',
    item: 'Rye loaf',
    quantity: 6,
    pickup: inDays(1),
    paid: false,
  },
  {
    id: '3',
    customer: 'Priya Nair',
    item: 'Almond croissant',
    quantity: 24,
    pickup: inDays(2),
    paid: true,
  },
  {
    id: '4',
    customer: 'Lucía Fernández',
    item: 'Seeded rolls',
    quantity: 40,
    pickup: inDays(4),
    paid: false,
  },
];

const columns: DataTableColumn<Order>[] = [
  { key: 'customer', header: 'Customer' },
  { key: 'item', header: 'Order', render: (row) => `${row.quantity} × ${row.item}` },
  { key: 'pickup', header: 'Pickup', render: (row) => dateFormat.format(row.pickup) },
  {
    key: 'total',
    header: 'Total',
    align: 'end',
    sortValue: total,
    render: (row) => `$${total(row)}`,
  },
  {
    key: 'paid',
    header: 'Payment',
    sortValue: (row) => Number(row.paid),
    render: (row) =>
      row.paid ? <Badge variant="success">Paid</Badge> : <Badge variant="warning">Due</Badge>,
  },
];

/** A small working app, so the theme controls have something real to restyle. */
export function OrderDesk() {
  const { toast } = useToast();
  const [orders, setOrders] = useState(firstOrders);
  const [customer, setCustomer] = useState('');
  const [error, setError] = useState('');
  const [item, setItem] = useState('Rye loaf');
  const [quantity, setQuantity] = useState('2');
  const [pickup, setPickup] = useState<Date | null>(() => inDays(1));
  const [paid, setPaid] = useState(false);

  const addOrder = (event: FormEvent) => {
    event.preventDefault();
    if (!customer.trim()) {
      setError('Enter who the order is for');
      return;
    }
    const order: Order = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      customer: customer.trim(),
      item,
      quantity: Math.min(99, Math.max(1, Math.round(Number(quantity)) || 1)),
      pickup: pickup ?? inDays(1),
      paid,
    };
    setOrders((current) => [order, ...current].slice(0, 6));
    setCustomer('');
    toast({
      title: 'Order added',
      description: `${order.quantity} × ${order.item} for ${order.customer}`,
      variant: 'success',
    });
  };

  const due = orders.filter((order) => !order.paid);

  return (
    <div className={styles.desk}>
      <div className={styles.main}>
        <div className={styles.stats}>
          <StatCard label="Open orders" value={orders.length} />
          <StatCard
            label="Order value"
            value={`$${orders.reduce((sum, o) => sum + total(o), 0)}`}
          />
          <StatCard label="Still to pay" value={`$${due.reduce((sum, o) => sum + total(o), 0)}`} />
        </div>
        <DataTable
          caption="Bakery orders"
          columns={columns}
          data={orders}
          getRowId={(row) => row.id}
          sortable
          selectable
          hoverable
        />
      </div>
      <form className={styles.form} onSubmit={addOrder} noValidate>
        <h2 className={styles.formTitle}>New order</h2>
        <Input
          label="Customer"
          placeholder="Full name"
          autoComplete="off"
          fullWidth
          value={customer}
          error={error || undefined}
          onChange={(event) => {
            setCustomer(event.target.value);
            setError('');
          }}
        />
        <Select
          label="Item"
          fullWidth
          options={Object.keys(prices).map((name) => ({ value: name, label: name }))}
          value={item}
          onChange={(event) => setItem(event.target.value)}
        />
        <div className={styles.pair}>
          <NumberInput
            label="Quantity"
            min={1}
            max={99}
            fullWidth
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />
          <DatePicker
            label="Pickup"
            fullWidth
            format={{ month: 'short', day: 'numeric' }}
            value={pickup}
            onChange={setPickup}
          />
        </div>
        <Switch label="Already paid" checked={paid} onCheckedChange={setPaid} />
        <Button type="submit" variant="primary" fullWidth>
          Add order
        </Button>
      </form>
    </div>
  );
}
