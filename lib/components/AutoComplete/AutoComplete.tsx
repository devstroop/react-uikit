import {
  useId,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
} from 'react';
import type { ComponentSize } from '../../sizes';
import { Icon } from '../Icon/Icon';
import styles from './AutoComplete.module.css';

export interface AutoCompleteOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface AutoCompleteProps {
  options?: readonly AutoCompleteOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSelect?: (value: string, option: AutoCompleteOption) => void;
  placeholder?: string;
  size?: ComponentSize;
  invalid?: boolean;
  disabled?: boolean;
  filter?: (option: AutoCompleteOption, query: string) => boolean;
  minLength?: number;
  filterDelay?: number;
  loadData?: (
    query: string
  ) => Promise<readonly AutoCompleteOption[]> | readonly AutoCompleteOption[];
  className?: string;
  name?: string;
  id?: string;
  'aria-label'?: string;
}

const defaultFilter = (option: AutoCompleteOption, query: string) =>
  option.label.toLowerCase().includes(query.toLowerCase());

export function AutoComplete({
  options = [],
  value,
  defaultValue = '',
  onChange,
  onSelect,
  placeholder = '',
  size = 'md',
  invalid = false,
  disabled = false,
  filter = defaultFilter,
  minLength = 0,
  filterDelay = 0,
  loadData,
  className,
  ...restProps
}: AutoCompleteProps) {
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const inputValue = value ?? internalValue;

  // Keep latest identities in refs so the debounce timer is not reset on
  // every render when callers pass inline functions/arrays.
  const optionsRef = useRef(options);
  const filterRef = useRef(filter);
  const loadDataRef = useRef(loadData);

  useEffect(() => {
    optionsRef.current = options;
    filterRef.current = filter;
    loadDataRef.current = loadData;
  });

  const isAsync = !!loadData || filterDelay > 0;

  const optionsSignature = useMemo(
    () =>
      options
        .map((o) => `${o.value}\u0000${o.label}\u0000${o.disabled ?? ''}`)
        .join('\u0001'),
    [options]
  );

  const [asyncFiltered, setAsyncFiltered] = useState<AutoCompleteOption[]>(
    () => {
      const initial = (value ?? defaultValue ?? '').trim();
      if (initial.length < minLength) return [];
      if (loadData) return [];
      if (initial === '') return [...options];
      return [...options.filter((option) => filter(option, initial))];
    }
  );

  const filtered = useMemo(() => {
    if (isAsync) return asyncFiltered;
    const query = inputValue.trim();
    if (query.length < minLength) return [];
    if (query === '') return [...options];
    return [...options.filter((option) => filter(option, query))];
  }, [isAsync, asyncFiltered, inputValue, options, filter, minLength]);

  useEffect(() => {
    if (!isAsync) return;
    const query = inputValue.trim();
    if (query.length < minLength) {
      setAsyncFiltered([]);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const opts = optionsRef.current;
        const f = filterRef.current;
        const ld = loadDataRef.current;
        let next: readonly AutoCompleteOption[];
        if (ld) {
          next = await ld(query);
        } else {
          next =
            query === ''
              ? [...opts]
              : opts.filter((option) => f(option, query));
        }
        if (!cancelled) setAsyncFiltered([...next]);
      } catch {
        if (!cancelled) setAsyncFiltered([]);
      }
    }, filterDelay);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [inputValue, minLength, filterDelay, isAsync, optionsSignature]);

  const enabledFilteredIndexes = filtered
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index >= 0);

  const [activeIndex, setActiveIndex] = useState(-1);

  const setQuery = (next: string) => {
    setInternalValue(next);
    onChange?.(next);
  };

  const select = (option: AutoCompleteOption) => {
    setQuery(option.label);
    onSelect?.(option.value, option);
    setOpen(false);
  };

  const move = (direction: 1 | -1) => {
    if (enabledFilteredIndexes.length === 0) return;
    const current = enabledFilteredIndexes.includes(activeIndex)
      ? enabledFilteredIndexes.indexOf(activeIndex)
      : direction === 1
        ? -1
        : 0;
    const next =
      enabledFilteredIndexes[
        (current + direction + enabledFilteredIndexes.length) %
          enabledFilteredIndexes.length
      ];
    if (next != null) setActiveIndex(next);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    setQuery(event.target.value);
    setOpen(true);
    setActiveIndex(-1);
  };

  const handleFocus = () => {
    if (disabled) return;
    if (inputValue !== '') setOpen(true);
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    if (
      rootRef.current &&
      !rootRef.current.contains(event.relatedTarget as Node)
    ) {
      setOpen(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!open) {
          setOpen(true);
          setActiveIndex(enabledFilteredIndexes[0] ?? -1);
        } else {
          move(1);
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (open) move(-1);
        break;
      case 'Enter':
        event.preventDefault();
        if (open && activeIndex >= 0 && filtered[activeIndex]) {
          select(filtered[activeIndex] as AutoCompleteOption);
        }
        break;
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        break;
      case 'Tab':
        if (open && activeIndex >= 0 && filtered[activeIndex]) {
          select(filtered[activeIndex] as AutoCompleteOption);
        }
        setOpen(false);
        break;
    }
  };

  const clear = () => {
    setQuery('');
    setActiveIndex(-1);
    setOpen(true);
    inputRef.current?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      <div
        className={[styles.wrap, styles[size], invalid ? styles.invalid : null]
          .filter(Boolean)
          .join(' ')}
      >
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            open && activeIndex >= 0
              ? `${baseId}-option-${activeIndex}`
              : undefined
          }
          aria-invalid={invalid || undefined}
          disabled={disabled}
          value={inputValue}
          placeholder={placeholder}
          className={styles.input}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          {...restProps}
        />
        {inputValue !== '' && !disabled && (
          <button
            type="button"
            className={styles.clear}
            aria-label="Clear"
            onClick={clear}
          >
            <Icon icon="close" size="sm" />
          </button>
        )}
      </div>
      {open &&
        (filtered.length === 0 ? (
          // No options → no listbox: an empty role="listbox" fails axe
          // aria-required-children either way (bare text child or no
          // children at all), so the empty state renders without the role.
          <div id={listboxId} className={styles.menu}>
            <div className={styles.empty}>No matches</div>
          </div>
        ) : (
          <div id={listboxId} role="listbox" className={styles.menu}>
            {filtered.map((option, index) => (
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space select the active option through the input's keydown handler
              <div
                key={option.value}
                id={`${baseId}-option-${index}`}
                role="option"
                tabIndex={-1}
                aria-selected={false}
                aria-disabled={option.disabled || undefined}
                className={[
                  styles.option,
                  index === activeIndex ? styles.active : null,
                  option.disabled ? styles.disabled : null,
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => {
                  if (!option.disabled) select(option);
                }}
                onMouseDown={(event) => {
                  event.preventDefault();
                  if (!option.disabled) select(option);
                }}
                onMouseEnter={() => {
                  if (!option.disabled) setActiveIndex(index);
                }}
              >
                {option.label}
              </div>
            ))}
          </div>
        ))}
    </div>
  );
}
