import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './Accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Display/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

const questions = [
  ['shipping', 'How long does delivery take?', 'Two to four working days in most countries.'],
  ['returns', 'Can I return an order?', 'Yes, within 30 days, as long as it is unused.'],
  ['support', 'How do I reach support?', 'Reply to any order email and a person will answer.'],
];
const items = questions.map(([value, question, answer]) => (
  <AccordionItem key={value} value={value}>
    <AccordionTrigger>{question}</AccordionTrigger>
    <AccordionContent>{answer}</AccordionContent>
  </AccordionItem>
));

export const Default: Story = {
  render: () => <Accordion defaultValue="shipping">{items}</Accordion>,
};

export const Joined: Story = {
  render: () => <Accordion variant="joined">{items}</Accordion>,
};

export const Plain: Story = {
  render: () => <Accordion variant="plain">{items}</Accordion>,
};

/** Several sections can stay open. */
export const Multiple: Story = {
  render: () => (
    <Accordion type="multiple" defaultValue={['shipping', 'returns']}>
      {items}
    </Accordion>
  ),
};
