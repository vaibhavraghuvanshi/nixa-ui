import { forwardRef } from 'react';
import { Button } from '../Button';
import type { LoadingButtonProps } from './LoadingButton.types';

export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>((props, ref) => {
  return <Button ref={ref} {...props} />;
});

LoadingButton.displayName = 'LoadingButton';

export type { LoadingButtonProps, ButtonVariant, ButtonSize } from './LoadingButton.types';
