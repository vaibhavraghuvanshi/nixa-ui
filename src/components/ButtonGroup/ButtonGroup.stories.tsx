import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronDownIcon } from '../../internal/icons';
import { Button } from '../Button';
import { Dropdown } from '../Dropdown';
import { MenuItem } from '../Menu';
import { ButtonGroup } from './ButtonGroup';

const meta: Meta<typeof ButtonGroup> = {
  title: 'Components/Buttons/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const Default: Story = {
  render: () => (
    <ButtonGroup attached aria-label="History">
      <Button variant="outline">Undo</Button>
      <Button variant="outline">Redo</Button>
      <Button variant="outline">Reset</Button>
    </ButtonGroup>
  ),
};

/** Buttons that belong together but do different things keep a gap. */
export const Spaced: Story = {
  render: () => (
    <ButtonGroup aria-label="Draft actions">
      <Button variant="primary">Publish</Button>
      <Button variant="outline">Save draft</Button>
    </ButtonGroup>
  ),
};

/** A main action with alternatives behind a menu. */
export const SplitButton: Story = {
  render: () => (
    <ButtonGroup attached aria-label="Merge">
      <Button variant="outline">Merge</Button>
      <Dropdown
        placement="bottom-end"
        trigger={
          <Button variant="outline" iconOnly aria-label="More ways to merge">
            <ChevronDownIcon />
          </Button>
        }
      >
        <MenuItem>Squash and merge</MenuItem>
        <MenuItem>Rebase and merge</MenuItem>
      </Dropdown>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  render: () => (
    <ButtonGroup attached orientation="vertical" aria-label="Zoom">
      <Button variant="outline">Zoom in</Button>
      <Button variant="outline">Zoom out</Button>
    </ButtonGroup>
  ),
};
