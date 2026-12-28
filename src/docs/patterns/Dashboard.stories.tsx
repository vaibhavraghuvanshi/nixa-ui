import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  DataTable,
  Drawer,
  Dropdown,
  Grid,
  Heading,
  IconButton,
  MenuItem,
  MenuSeparator,
  Navbar,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  Stack,
  StatCard,
  useDisclosure,
  useMediaQuery,
  type DataTableColumn,
} from '../../index';
import { FolderIcon, PlusIcon } from '../../internal/icons';
import { ChartIcon, HomeIcon, MailIcon, SettingsIcon } from '../icons';

const meta: Meta = {
  title: 'Patterns/Dashboard',
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

interface Order {
  id: string;
  customer: string;
  status: 'Paid' | 'Pending' | 'Refunded';
  total: number;
}

const orders: Order[] = [
  { id: '1042', customer: 'Amara Osei', status: 'Paid', total: 128 },
  { id: '1041', customer: 'Jonas Weber', status: 'Pending', total: 64.5 },
  { id: '1040', customer: 'Priya Nair', status: 'Paid', total: 312 },
  { id: '1039', customer: 'Lucía Fernández', status: 'Refunded', total: 48 },
];
const tone = { Paid: 'success', Pending: 'warning', Refunded: 'secondary' } as const;
const columns: DataTableColumn<Order>[] = [
  { key: 'id', header: 'Order', render: ({ id }) => `#${id}` },
  { key: 'customer', header: 'Customer' },
  {
    key: 'status',
    header: 'Status',
    render: ({ status }) => <Badge variant={tone[status]}>{status}</Badge>,
  },
  { key: 'total', header: 'Total', align: 'end', render: ({ total }) => `$${total.toFixed(2)}` },
];

const navigation = (
  <SidebarGroup>
    <SidebarItem href="#home" icon={<HomeIcon />} active>
      Home
    </SidebarItem>
    <SidebarItem href="#orders" icon={<FolderIcon />}>
      Orders
    </SidebarItem>
    <SidebarItem href="#messages" icon={<MailIcon />} badge={<Badge size="sm">2</Badge>}>
      Messages
    </SidebarItem>
    <SidebarItem href="#reports" icon={<ChartIcon />}>
      Reports
    </SidebarItem>
    <SidebarItem href="#settings" icon={<SettingsIcon />}>
      Settings
    </SidebarItem>
  </SidebarGroup>
);

function DashboardPage() {
  const isWide = useMediaQuery('(min-width: 768px)');
  const menu = useDisclosure();
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {isWide && (
        <Sidebar collapsible header="Acme">
          {navigation}
        </Sidebar>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <Navbar
          sticky
          bordered
          brand={
            isWide ? (
              <Breadcrumb items={[{ label: 'Acme', href: '#acme' }, { label: 'Home' }]} />
            ) : (
              <Button variant="outline" size="sm" onClick={menu.open}>
                Menu
              </Button>
            )
          }
          actions={
            <Dropdown
              placement="bottom-end"
              trigger={
                <IconButton variant="ghost" aria-label="AO, your account">
                  <Avatar size="sm" name="Amara Osei" />
                </IconButton>
              }
            >
              <MenuItem>Profile</MenuItem>
              <MenuItem>Settings</MenuItem>
              <MenuSeparator />
              <MenuItem>Sign out</MenuItem>
            </Dropdown>
          }
        />
        <main style={{ padding: isWide ? '2rem' : '1rem' }}>
          <Stack gap={6}>
            <Stack direction="row" justify="space-between" align="center">
              <Heading as="h1" size="xl">
                Good morning
              </Heading>
              <Button variant="primary" leftIcon={<PlusIcon />}>
                New order
              </Button>
            </Stack>
            <Grid minChildWidth="13rem" gap={4}>
              <StatCard label="Sales" value="$4,820" change="12%" trend="up" helpText="this week" />
              <StatCard label="Orders" value="96" change="4%" trend="up" helpText="this week" />
              <StatCard
                label="Refunds"
                value="3"
                change="2"
                trend="up"
                sentiment="negative"
                helpText="this week"
              />
            </Grid>
            <DataTable
              columns={columns}
              data={orders}
              getRowId={(order) => order.id}
              sortable
              selectable
              selectedIds={selected}
              onSelectionChange={setSelected}
              caption="Recent orders"
            />
          </Stack>
        </main>
      </div>
      <Drawer open={menu.isOpen} onClose={menu.close} side="left" title="Acme">
        <nav aria-label="Main">{navigation}</nav>
      </Drawer>
    </div>
  );
}

/** Below 768px the sidebar moves into a drawer. */
export const Dashboard: Story = { render: () => <DashboardPage /> };
