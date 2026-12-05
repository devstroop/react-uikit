import { InputHTMLAttributes } from 'react';
import { ComponentSize } from '../../sizes';
export type MaskSize = ComponentSize;
export interface MaskProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'value' | 'defaultValue' | 'onChange'> {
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
export declare function formatMasked(value: string, mask: string, characterPattern?: RegExp): string;
export declare const Mask: import('react').ForwardRefExoticComponent<MaskProps & import('react').RefAttributes<HTMLInputElement>>;
