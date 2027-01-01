import { useState } from 'react';
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  Checkbox,
  CodeBlock,
  CommandPalette,
  DatePicker,
  Input,
  Kbd,
  ProgressBar,
  SegmentedControl,
  Select,
  Slider,
  StatCard,
  Switch,
  type CommandItem,
} from '../../index';
import { SearchIcon } from '../../internal/icons';
import { DocLink, packageName, useDocsNavigate, VersionBadge } from '../blocks';
import { NewBadge } from '../blocks/NewBadge';
import { catalog, componentPath, components, docsPath, type CategoryName } from '../catalog';
import {
  BellIcon,
  CardIcon,
  CompassIcon,
  CursorIcon,
  FormIcon,
  LayersIcon,
  SparkleIcon,
  TableIcon,
  ToolIcon,
} from '../icons';
import styles from './Welcome.module.css';

const categoryIcons: Record<CategoryName, typeof CardIcon> = {
  Foundation: LayersIcon,
  Buttons: CursorIcon,
  Forms: FormIcon,
  Navigation: CompassIcon,
  Display: CardIcon,
  Feedback: BellIcon,
  Data: TableIcon,
  Marketing: SparkleIcon,
  Utilities: ToolIcon,
};

const installCommands: Record<string, string> = {
  npm: 'npm install',
  pnpm: 'pnpm add',
  yarn: 'yarn add',
  bun: 'bun add',
};

const guides = [
  ['Overview/Getting Started', 'Install, add the styles and use a component'],
  ['Foundations/Theming', 'Use your brand colours, in light and dark'],
  ['Guides/Forms', 'Validation, native submits and React Hook Form'],
  ['Foundations/Accessibility', 'What is covered and what to check yourself'],
] as const;

function Search() {
  const navigate = useDocsNavigate();
  const [open, setOpen] = useState(false);
  const items: CommandItem[] = [
    ...components.map(({ name, category, description }) => ({
      id: name,
      label: name,
      group: category,
      keywords: description.toLowerCase().split(/\W+/),
      onSelect: () => navigate(componentPath(name)),
    })),
    ...guides.map(([title]) => ({
      id: title,
      label: title.split('/')[1],
      group: 'Guides',
      onSelect: () => navigate(docsPath(title)),
    })),
  ];
  return (
    <>
      <Button size="lg" variant="outline" leftIcon={<SearchIcon />} onClick={() => setOpen(true)}>
        Search components
      </Button>
      <CommandPalette
        items={items}
        open={open}
        onOpenChange={setOpen}
        // Storybook has its own Ctrl+K
        hotkey={null}
        label="Search components"
        placeholder="Search components and guides"
        footer={
          <span>
            <Kbd size="sm">Enter</Kbd> to open
          </span>
        }
      />
    </>
  );
}

function Showcase() {
  const [seats, setSeats] = useState(12);
  const [billing, setBilling] = useState('yearly');
  const price = seats * (billing === 'yearly' ? 8 : 10);

  return (
    <div className={styles.showcase}>
      <Card padding={5} className={styles.plan}>
        <div className={styles.cardTitle}>Team plan</div>
        <SegmentedControl
          aria-label="Billing"
          fullWidth
          options={[
            { value: 'monthly', label: 'Monthly' },
            { value: 'yearly', label: 'Yearly' },
          ]}
          value={billing}
          onChange={setBilling}
        />
        <Slider label="Seats" min={1} max={50} value={seats} onChange={setSeats} showValue />
        <div className={styles.price}>
          <strong>${price}</strong> per month
        </div>
        <Button variant="primary" fullWidth>
          Choose plan
        </Button>
      </Card>
      <Card padding={5} className={styles.project}>
        <div className={styles.cardTitle}>New project</div>
        <Input label="Name" defaultValue="Website refresh" fullWidth />
        <div className={styles.pair}>
          <Select
            label="Owner"
            fullWidth
            options={[
              { value: 'amara', label: 'Amara Osei' },
              { value: 'jonas', label: 'Jonas Weber' },
            ]}
          />
          <DatePicker label="Due" fullWidth defaultValue={new Date(2026, 8, 18)} />
        </div>
        <Checkbox label="Notify the team" defaultChecked />
        <div className={styles.actions}>
          <Button variant="ghost">Cancel</Button>
          <Button variant="primary">Create project</Button>
        </div>
      </Card>
      <div className={styles.side}>
        <StatCard
          label="Active members"
          value="248"
          change="12%"
          trend="up"
          helpText="vs last month"
        />
        <Card padding={5} className={styles.release}>
          <div className={styles.releaseHeader}>
            <span className={styles.cardTitle}>Autumn release</span>
            <Badge variant="success">On track</Badge>
          </div>
          <ProgressBar value={68} aria-label="Autumn release" />
          <div className={styles.releaseHeader}>
            <AvatarGroup size="sm" max={3}>
              <Avatar name="Amara Osei" />
              <Avatar name="Jonas Weber" />
              <Avatar name="Priya Nair" />
              <Avatar name="Lucía Fernández" />
            </AvatarGroup>
            <Switch size="sm" label="Follow" defaultChecked />
          </div>
        </Card>
      </div>
    </div>
  );
}

export function Welcome() {
  const [manager, setManager] = useState('npm');

  return (
    <div className={`sb-unstyled ${styles.page}`} data-docs-wide="">
      <header className={styles.hero}>
        <VersionBadge />
        <h1 className={styles.title}>React components you can make your own</h1>
        <p className={styles.lead}>
          {components.length} accessible components in TypeScript. Theme them with CSS variables and
          ship only what you import, with no runtime dependencies.
        </p>
        <div className={styles.cta}>
          <Button asChild size="lg" variant="primary">
            <DocLink to={docsPath('Overview/Getting Started')}>Get started</DocLink>
          </Button>
          <Search />
        </div>
      </header>

      <section aria-label="Live example">
        <Showcase />
      </section>

      <section className={styles.install}>
        <div className={styles.installText}>
          <h2 className={styles.heading}>Install</h2>
          <SegmentedControl
            aria-label="Package manager"
            size="sm"
            options={Object.keys(installCommands).map((value) => ({ value, label: value }))}
            value={manager}
            onChange={setManager}
          />
        </div>
        <CodeBlock language="bash" code={`${installCommands[manager]} ${packageName}`} />
      </section>

      <section>
        <h2 className={styles.heading}>Components</h2>
        <div className={styles.categories}>
          {catalog.map((category) => {
            const Icon = categoryIcons[category.name];
            return (
              <div key={category.name} className={styles.category}>
                <div className={styles.categoryHeader}>
                  <Icon className={styles.categoryIcon} />
                  <h3 className={styles.categoryName}>{category.name}</h3>
                  <span className={styles.count}>{category.components.length}</span>
                </div>
                <p className={styles.categoryText}>{category.description}</p>
                <ul className={styles.links}>
                  {category.components.map(({ name, isNew }) => (
                    <li key={name}>
                      <DocLink className={styles.link} to={componentPath(name)}>
                        {name}
                      </DocLink>
                      {isNew && (
                        <>
                          {' '}
                          <NewBadge />
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className={styles.heading}>Guides</h2>
        <ul className={styles.guides}>
          {guides.map(([title, description]) => (
            <li key={title}>
              <DocLink className={styles.guide} to={docsPath(title)}>
                <strong>{title.split('/')[1]}</strong>
                <span>{description}</span>
              </DocLink>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
