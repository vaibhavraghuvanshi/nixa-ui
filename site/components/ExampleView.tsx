'use client';

import { useState, type ReactNode } from 'react';
import {
  CodeBlock,
  IconButton,
  SegmentedControl,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useTheme,
} from '../../src';
import { MoonIcon, SunIcon } from '../../src/internal/icons';
import { previews } from '../.generated/previews';
import { storybookHref } from '../lib/site';
import type { Example } from '../lib/types';
import { DesktopIcon, ExternalIcon, PhoneIcon, TabletIcon } from './icons';
import { StoryFrame } from './StoryFrame';
import styles from './ExampleView.module.css';

const widths = { full: undefined, tablet: 768, phone: 375 } as const;
type Screen = keyof typeof widths;

/**
 * A story with its code. It renders in the page until someone asks for another
 * screen size or theme. Those need a frame, so that media queries and overlays
 * see the size and theme that were asked for.
 */
export function ExampleView({
  component,
  example,
  code = example.code,
  args,
  controls,
}: {
  component: string;
  example: Example;
  code?: string;
  args?: Record<string, unknown>;
  controls?: ReactNode;
}) {
  const { theme } = useTheme();
  const [screen, setScreen] = useState<Screen>('full');
  const [flipped, setFlipped] = useState(false);
  const Story = previews[component];
  const shown = flipped ? (theme === 'dark' ? 'light' : 'dark') : theme;

  return (
    <Tabs defaultValue="preview" variant="segmented" className={styles.root}>
      <div className={styles.toolbar}>
        <TabsList aria-label={`${example.title} example`}>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <div className={styles.tools}>
          <div className={styles.screens}>
            <SegmentedControl
              aria-label="Screen size"
              size="sm"
              iconOnly
              options={[
                { value: 'full', label: 'Full width', icon: <DesktopIcon /> },
                { value: 'tablet', label: 'Tablet', icon: <TabletIcon /> },
                { value: 'phone', label: 'Phone', icon: <PhoneIcon /> },
              ]}
              value={screen}
              onChange={(value) => setScreen(value as Screen)}
            />
          </div>
          <IconButton
            size="sm"
            variant="ghost"
            aria-label={`Preview in ${shown === 'dark' ? 'light' : 'dark'}`}
            onClick={() => setFlipped(!flipped)}
          >
            {shown === 'dark' ? <SunIcon /> : <MoonIcon />}
          </IconButton>
          <a
            className={styles.external}
            href={storybookHref(example.storyId)}
            aria-label={`Open ${example.title} in Storybook`}
          >
            <ExternalIcon />
          </a>
        </div>
      </div>
      <TabsContent value="preview" className={styles.panel}>
        <div className={styles.stage}>
          {example.framed || flipped || screen !== 'full' ? (
            <StoryFrame
              component={component}
              example={example}
              args={args}
              theme={flipped ? shown : undefined}
              width={widths[screen]}
            />
          ) : (
            <div className={`${styles.inline} ${styles[example.layout]}`}>
              <Story story={example.id} args={args} />
            </div>
          )}
        </div>
        {controls}
      </TabsContent>
      <TabsContent value="code" className={styles.panel}>
        <CodeBlock code={code} maxHeight="32rem" className={styles.code} />
      </TabsContent>
    </Tabs>
  );
}
