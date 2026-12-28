import { forwardRef, useRef, useState, type DragEvent } from 'react';
import { FieldFrame, useFieldIds } from '../../internal/Field';
import { CloseIcon, FileIcon, UploadIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import { joinIds, useMergedRefs } from '../../utils/compose';
import type { FileUploadProps } from './FileUpload.types';
import styles from './FileUpload.module.css';

/** The browser only applies `accept` to its picker, so dropped files need the same check. */
function isAccepted(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule);
      if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
      return type === rule;
    });
}

/** Characters that reverse text let `exe.png` stand in for `gnp.exe`. */
const plainName = (name: string) => name.replace(/[\u202a-\u202e\u2066-\u2069]/g, '');

/**
 * Makes the native field hold exactly `files`, since that is what a form
 * submits: dropped files are added, rejected and removed ones are not sent.
 */
function syncInput(input: HTMLInputElement | null, files: File[]) {
  if (!input) return;
  const current = Array.from(input.files ?? []);
  if (current.length === files.length && files.every((file, i) => file === current[i])) return;
  try {
    const transfer = new DataTransfer();
    files.forEach((file) => transfer.items.add(file));
    input.files = transfer.files;
  } catch {
    // Can't be edited here, so send nothing rather than the wrong files
    input.value = '';
  }
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      label,
      hint,
      error,
      accept,
      multiple = false,
      maxSize,
      onFiles,
      onReject,
      disabled = false,
      required,
      fullWidth,
      id,
      className,
      children,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const [files, setFiles] = useState<File[]>([]);
    const [dragging, setDragging] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const mergedRef = useMergedRefs(ref, inputRef);
    // dragenter/dragleave also fire for children; only 0 means the pointer left
    const dragDepth = useRef(0);
    const ids = useFieldIds({ id, hint, error, describedBy });

    const update = (next: File[]) => {
      setFiles(next);
      syncInput(inputRef.current, next);
      onFiles?.(next);
    };

    const addFiles = (list: FileList | null) => {
      if (!list || list.length === 0) return;
      const incoming = multiple ? Array.from(list) : [list[0]];
      const fits = (file: File) =>
        isAccepted(file, accept) && (maxSize === undefined || file.size <= maxSize);
      const accepted = incoming.filter(fits);
      const rejected = incoming.filter((file) => !fits(file));
      if (rejected.length > 0) onReject?.(rejected);
      if (accepted.length > 0) update(accepted);
      else syncInput(inputRef.current, files);
    };

    const removeFile = (file: File) => update(files.filter((item) => item !== file));

    const openPicker = () => {
      if (!disabled) inputRef.current?.click();
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      dragDepth.current = 0;
      setDragging(false);
      if (!disabled) addFiles(event.dataTransfer.files);
    };

    return (
      <FieldFrame
        ids={ids}
        label={label}
        labelAs="span"
        hint={hint}
        error={error}
        required={required}
        fullWidth={fullWidth}
        className={className}
      >
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled || undefined}
          aria-describedby={ids.describedBy}
          aria-labelledby={
            label ? joinIds(ids.labelId, `${ids.controlId}-prompt`) : `${ids.controlId}-prompt`
          }
          className={cn(
            styles.dropzone,
            dragging && styles.dropzoneActive,
            ids.invalid && styles.invalid,
            disabled && styles.disabled,
          )}
          onClick={openPicker}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              openPicker();
            }
          }}
          onDragEnter={(event) => {
            event.preventDefault();
            dragDepth.current += 1;
            if (!disabled) setDragging(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled && !dragging) setDragging(true);
          }}
          onDragLeave={() => {
            dragDepth.current = Math.max(0, dragDepth.current - 1);
            if (dragDepth.current === 0) setDragging(false);
          }}
          onDrop={handleDrop}
        >
          <span className={styles.icon}>
            <UploadIcon size={18} />
          </span>
          <span id={`${ids.controlId}-prompt`} className={styles.text}>
            {children ??
              (multiple
                ? 'Drag files here or click to browse'
                : 'Drag a file here or click to browse')}
          </span>
        </div>
        <input
          ref={mergedRef}
          id={ids.controlId}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          required={required}
          className={styles.hiddenInput}
          aria-invalid={ids.invalid || undefined}
          onChange={(event) => addFiles(event.target.files)}
          {...rest}
        />
        {files.length > 0 && (
          <ul className={styles.fileList}>
            {files.map((file, index) => (
              <li
                key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
                className={styles.file}
              >
                <FileIcon className={styles.fileIcon} />
                <span className={styles.fileName}>{plainName(file.name)}</span>
                <span className={styles.fileSize}>{formatSize(file.size)}</span>
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => removeFile(file)}
                  disabled={disabled}
                  aria-label={`Remove ${plainName(file.name)}`}
                >
                  <CloseIcon size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </FieldFrame>
    );
  },
);

FileUpload.displayName = 'FileUpload';

export type { FileUploadProps } from './FileUpload.types';
