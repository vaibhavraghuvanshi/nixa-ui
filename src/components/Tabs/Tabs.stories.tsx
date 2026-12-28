import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

const panels = (
  <>
    <TabsContent value="account">Change your name, photo and email address.</TabsContent>
    <TabsContent value="security">Set a password and review where you are signed in.</TabsContent>
    <TabsContent value="billing">See invoices and update your card.</TabsContent>
  </>
);
const triggers = (
  <>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
  </>
);

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account">
      <TabsList aria-label="Settings">{triggers}</TabsList>
      {panels}
    </Tabs>
  ),
};

export const Segmented: Story = {
  render: () => (
    <Tabs defaultValue="account" variant="segmented">
      <TabsList aria-label="Settings">{triggers}</TabsList>
      {panels}
    </Tabs>
  ),
};

export const Pills: Story = {
  render: () => (
    <Tabs defaultValue="account" variant="pills">
      <TabsList aria-label="Settings">{triggers}</TabsList>
      {panels}
    </Tabs>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="account" orientation="vertical">
      <TabsList aria-label="Settings">{triggers}</TabsList>
      {panels}
    </Tabs>
  ),
};

export const Controlled: Story = {
  render: function ControlledStory() {
    const [value, setValue] = useState('security');
    return (
      <Tabs value={value} onValueChange={setValue}>
        <TabsList aria-label="Settings">{triggers}</TabsList>
        {panels}
      </Tabs>
    );
  },
};
