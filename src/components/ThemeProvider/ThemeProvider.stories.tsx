import type { Meta, StoryObj } from '@storybook/react-vite';
import { useTheme } from '../../hooks/useTheme';
import { Stack } from '../Stack';
import { Text } from '../Text';
import { ThemeSwitcher } from '../ThemeSwitcher';
import { ThemeProvider } from './ThemeProvider';

const meta: Meta<typeof ThemeProvider> = {
  title: 'Components/Utilities/ThemeProvider',
  component: ThemeProvider,
  tags: ['autodocs'],
  // Acts on the whole page, so the docs show it in a frame
  parameters: { docs: { story: { inline: false, height: '9rem' } } },
};

export default meta;
type Story = StoryObj<typeof ThemeProvider>;

function Status() {
  const { theme, preference } = useTheme();
  return (
    <Text>
      Showing {theme}. You chose {preference}.
    </Text>
  );
}

/** Wrap the app once. `useTheme` and `ThemeSwitcher` then share the same theme. */
export const Default: Story = {
  render: () => (
    <ThemeProvider persist={false} defaultTheme="dark">
      <Stack gap={4} align="center">
        <ThemeSwitcher variant="segmented" />
        <Status />
      </Stack>
    </ThemeProvider>
  ),
};
