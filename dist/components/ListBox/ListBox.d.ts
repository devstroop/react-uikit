import { CSSProperties, ReactNode } from 'react';
import { ComponentSize } from '../../sizes';
export interface ListBoxOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface ListBoxProps {
    options?: readonly ListBoxOption[];
    value?: string | string[];
    defaultValue?: string | string[];
    multiple?: boolean;
    disabled?: boolean;
    size?: ComponentSize;
    readOnly?: boolean;
    emptyText?: string;
    empty?: ReactNode;
    onChange?: (value: string | string[]) => void;
    className?: string;
    style?: CSSProperties;
    'aria-label'?: string;
    'aria-labelledby'?: string;
}
export declare function ListBox({ options, value, defaultValue, multiple, disabled, size, readOnly, emptyText, empty, onChange, className, style, ...ariaProps }: ListBoxProps): import("react").JSX.Element;
