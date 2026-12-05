import {
  forwardRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
} from 'react';
import type { ComponentSize } from '../../sizes';
import styles from './Mask.module.css';

export type MaskSize = ComponentSize;

export interface MaskProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type' | 'value' | 'defaultValue' | 'onChange'
> {
  size?: MaskSize;
  invalid?: boolean;
  mask: string;
  /** Regex a `*` slot accepts. Defaults to alphanumeric. Only the source is
   *  used; `g`/`y` flags are stripped to avoid stateful lastIndex. Avoid
   *  patterns with nested quantifiers to prevent catastrophic backtracking. */
  characterPattern?: RegExp;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

const DEFAULT_CHAR_PATTERN = /[A-Za-z0-9]/;

export function formatMasked(
  value: string,
  mask: string,
  characterPattern: RegExp = DEFAULT_CHAR_PATTERN
): string {
  const chars = [...value].slice(0, 4096);
  let vi = 0;
  let out = '';
  // Guard against ReDoS-prone patterns (quantified groups followed by a
  // quantifier) by falling back to the default alphanumeric pattern.
  const dangerous = /\([^)]*[*+?{][^)]*\)\s*[*+{]/.test(
    characterPattern.source
  );
  const safePattern = dangerous ? DEFAULT_CHAR_PATTERN : characterPattern;
  const pattern = new RegExp(
    safePattern.source,
    safePattern.flags.replace(/[gy]/g, '')
  );
  for (let i = 0; i < mask.length; i++) {
    const m = mask[i] ?? '';
    if (m === '#') {
      while (vi < chars.length && !/\d/.test(chars[vi] ?? '')) vi++;
      if (vi >= chars.length) break;
      out += chars[vi++] ?? '';
    } else if (m === '*') {
      while (vi < chars.length && !pattern.test(chars[vi] ?? '')) vi++;
      if (vi >= chars.length) break;
      out += chars[vi++] ?? '';
    } else {
      const hasSlotAfter = /[#*]/.test(mask.slice(i + 1));
      if (hasSlotAfter) {
        // Only emit the separator when a fillable character for an upcoming
        // slot actually remains in the input.
        let fillable = false;
        const upcoming = mask.slice(i + 1);
        if (/#/.test(upcoming)) {
          for (let j = vi; j < chars.length; j++) {
            if (/\d/.test(chars[j] ?? '')) {
              fillable = true;
              break;
            }
          }
        }
        if (!fillable && /\*/.test(upcoming)) {
          for (let j = vi; j < chars.length; j++) {
            if (pattern.test(chars[j] ?? '')) {
              fillable = true;
              break;
            }
          }
        }
        if (fillable) out += m;
      } else if (vi > 0) {
        out += m;
      }
    }
  }
  return out;
}

export const Mask = forwardRef<HTMLInputElement, MaskProps>(function Mask(
  {
    size = 'md',
    invalid = false,
    mask,
    characterPattern,
    value,
    defaultValue = '',
    onChange,
    className,
    onKeyDown,
    ...props
  },
  ref
) {
  const [text, setText] = useState(defaultValue ?? '');
  const isControlled = value !== undefined;
  const displayed = isControlled ? (value ?? '') : text;
  const pattern = characterPattern ?? DEFAULT_CHAR_PATTERN;

  const commit = (raw: string) => {
    const next = formatMasked(raw, mask, pattern);
    if (!isControlled) setText(next);
    onChange?.(next);
    return next;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    commit(event.target.value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      const caret = event.currentTarget.selectionStart ?? displayed.length;
      const before = displayed[caret - 1];
      if (before !== undefined && !/\d/.test(before)) {
        event.preventDefault();
        const digits = displayed.replace(/\D/g, '');
        commit(formatMasked(digits.slice(0, -1), mask));
      }
    }
    onKeyDown?.(event);
  };

  return (
    <input
      ref={ref}
      type="text"
      // Size hook for containers (FormField reads it to size the box).
      data-size={size}
      value={displayed}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      className={[
        styles.mask,
        styles[size],
        invalid ? styles.invalid : null,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
});
