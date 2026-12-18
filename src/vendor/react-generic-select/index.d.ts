import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import { ReactNode } from 'react';
import { VariantProps } from 'class-variance-authority';
import * as react_jsx_runtime from 'react/jsx-runtime';

declare const multiSelectVariants: (props?: ({
    variant?: "default" | "secondary" | "destructive" | "inverted" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface GenericMultiSelectProps<T extends Record<string, any>, K extends keyof T = keyof T> extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "defaultValue">, VariantProps<typeof multiSelectVariants> {
    options: T[];
    valueKey: K;
    getOptionLabel: (option: T) => string;
    /**
     * Render custom content for each row in the list. Chips keep using
     * `getOptionLabel`; local search matches the label and value, not this content.
     */
    renderOption?: (option: T, state: {
        selected: boolean;
    }) => React.ReactNode;
    placeholder?: string;
    onValueChange: (value: T[K][]) => void;
    setAlternativeValue?: (value?: T[]) => void;
    defaultValue?: T[];
    animation?: number;
    maxCount?: number;
    modalPopover?: boolean;
    asChild?: boolean;
    className?: string;
    onLoadMore?: () => void;
    hasNextPage?: boolean;
    isFetchingNextPage?: boolean;
    onSearchChange?: (searchTerm: string) => void;
    isLoading?: boolean;
}
declare const GenericMultiSelect: {
    <T extends Record<string, any>, K extends keyof T = keyof T>(props: GenericMultiSelectProps<T, K> & React.RefAttributes<HTMLButtonElement>): React.ReactElement | null;
    displayName?: string;
};

interface GenericSingleSelectProps<T extends Record<string, any>, K extends keyof T = keyof T> {
    options: T[];
    valueKey: K;
    labelKey: keyof T;
    /**
     * Render custom content for each row in the list. The trigger keeps showing
     * `labelKey`; local search matches the label and value, not this content.
     */
    renderOption?: (option: T, state: {
        selected: boolean;
    }) => ReactNode;
    value?: T[keyof T] | null;
    defaultValue?: Partial<T>;
    placeholder?: string;
    onValueChange: (value: T[K] | null) => void;
    onSearchChange?: (searchTerm: string) => void;
    onLoadMore?: () => void;
    displayClassName?: string;
    hasNextPage?: boolean;
    isFetchingNextPage?: boolean;
    isLoading?: boolean;
    className?: string;
}
declare function GenericSingleSelect<T extends Record<string, any>, K extends keyof T = keyof T>({ options, valueKey, labelKey, renderOption, value, defaultValue, placeholder, onValueChange, onSearchChange, onLoadMore, hasNextPage, isFetchingNextPage, isLoading, className, displayClassName, }: GenericSingleSelectProps<T, K>): react_jsx_runtime.JSX.Element;

export { GenericMultiSelect, type GenericMultiSelectProps, GenericSingleSelect, type GenericSingleSelectProps };
