/**
 * Changes an input the way a user would. Assigning `.value` directly bypasses
 * React's change tracking, so `onChange` would never fire.
 */
export function setNativeValue(input: HTMLInputElement, value: string): void {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  setter?.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}
