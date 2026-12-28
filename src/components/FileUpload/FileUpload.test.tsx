import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FileUpload } from './FileUpload';

describe('FileUpload', () => {
  it('renders dropzone with label', () => {
    render(<FileUpload label="Upload file" />);
    expect(screen.getByText('Upload file')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('calls onFiles when file selected', async () => {
    const onFiles = vi.fn();
    render(<FileUpload label="Upload" onFiles={onFiles} />);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['hello'], 'test.txt', { type: 'text/plain' });
    fireEvent.change(input, { target: { files: [file] } });
    expect(onFiles).toHaveBeenCalledWith([file]);
    expect(screen.getByText('test.txt')).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(<FileUpload label="Upload" error="Required" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Required');
  });

  it('opens file picker on dropzone click', async () => {
    const user = userEvent.setup();
    render(<FileUpload label="Upload" />);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const clickSpy = vi.spyOn(input, 'click');
    await user.click(screen.getByRole('button'));
    expect(clickSpy).toHaveBeenCalled();
  });
});
