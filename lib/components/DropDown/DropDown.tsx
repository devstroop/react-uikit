import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import type { ComponentSize } from '../../sizes';
import styles from './DropDown.module.css';

export interface DropDownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropDownProps {
  options?: readonly DropDownOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  size?: ComponentSize;
  invalid?: boolean;
  disabled?: boolean;
  className?: string;
  id?: string;
  'aria-label'?: string;
}

const CHEVRON =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")";

export function DropDown({
  options = [],
  value,
  defaultValue,
  onChange,
  placeholder = 'Select…',
  size = 'md',
  invalid = false,
  disabled = false,
  className,
  ...ariaProps
}: DropDownProps) {
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const unmountingRef = useRef(false);
  const [internalValue, setInternalValue] = useState<string | undefined>(
    defaultValue
  );
  const [open, setOpen] = useState(false);
  const [flipUp, setFlipUp] = useState(false);
  const selectedValue = value ?? internalValue;

  const enabledIndexes = options
    .map((option, index) =>
      option.label === '' || option.disabled ? -1 : index
    )
    .filter((index) => index >= 0);

  const selectedIndex = options.findIndex(
    (option) => option.value === selectedValue
  );
  const [activeIndex, setActiveIndex] = useState(() =>
    enabledIndexes.includes(0) ? 0 : (enabledIndexes[0] ?? -1)
  );

  const openPopup = useCallback(() => {
    if (disabled) return;
    const target =
      selectedIndex >= 0 && enabledIndexes.includes(selectedIndex)
        ? selectedIndex
        : enabledIndexes[0];
    setActiveIndex(target ?? -1);
    // Flip the menu above the trigger when there isn't room below.
    const trigger = triggerRef.current;
    if (trigger) {
      const rect = trigger.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      // Prefer the side with more room; only consider flipping when the
      // preferred (below) side is tight.
      setFlipUp(spaceBelow < 280 && rect.top > spaceBelow);
    } else {
      setFlipUp(false);
    }
    setOpen(true);
  }, [disabled, selectedIndex, enabledIndexes]);

  const closePopup = useCallback(() => {
    setOpen(false);
    setFlipUp(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [open]);

  // Progressive enhancement: promote the menu into the top layer via the
  // native Popover API when available. Unsupported browsers keep the
  // existing inline menu + manual-dismiss behaviour.
  useLayoutEffect(() => {
    if (!open) return;
    unmountingRef.current = false;
    const menu = menuRef.current;
    if (!menu || typeof menu.showPopover !== 'function') return;
    try {
      menu.showPopover();
    } catch {
      /* already open or unsupported */
    }
    return () => {
      unmountingRef.current = true;
      if (
        typeof menu.hidePopover === 'function' &&
        typeof menu.matches === 'function' &&
        menu.matches(':popover-open')
      ) {
        try {
          menu.hidePopover();
        } catch {
          /* already closed or unsupported */
        }
      }
    };
  }, [open]);

  const select = (optionValue: string) => {
    setInternalValue(optionValue);
    onChange?.(optionValue);
    setOpen(false);
    setFlipUp(false);
    triggerRef.current?.focus();
  };

  const move = (direction: 1 | -1) => {
    if (enabledIndexes.length === 0) return;
    const current = enabledIndexes.includes(activeIndex)
      ? enabledIndexes.indexOf(activeIndex)
      : 0;
    const next =
      enabledIndexes[
        (current + direction + enabledIndexes.length) % enabledIndexes.length
      ];
    if (next != null) setActiveIndex(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!open) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        openPopup();
      }
      return;
    }
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        move(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        move(-1);
        break;
      case 'Home':
        event.preventDefault();
        if (enabledIndexes[0] != null) setActiveIndex(enabledIndexes[0]);
        break;
      case 'End':
        event.preventDefault();
        if (enabledIndexes[enabledIndexes.length - 1] != null) {
          setActiveIndex(enabledIndexes[enabledIndexes.length - 1]!);
        }
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (
          activeIndex >= 0 &&
          options[activeIndex] &&
          enabledIndexes.includes(activeIndex)
        ) {
          select(options[activeIndex]?.value ?? '');
        }
        break;
      case 'Escape':
        event.preventDefault();
        closePopup();
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  };

  const selectedOption = options.find(
    (option) => option.value === selectedValue
  );

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- delegates keyboard handling to the trigger and popup; the root has no click semantics of its own
    <div
      ref={rootRef}
      className={[styles.root, className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        className={[
          styles.trigger,
          styles[size],
          open ? styles.open : null,
          invalid ? styles.invalid : null,
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={() => (open ? setOpen(false) : openPopup())}
        {...ariaProps}
      >
        <span className={selectedOption ? styles.label : styles.placeholder}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span
          className={[styles.chevron, open ? styles.chevronOpen : null]
            .filter(Boolean)
            .join(' ')}
          style={{ backgroundImage: CHEVRON }}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div
          ref={menuRef}
          id={listboxId}
          popover={
            typeof HTMLElement !== 'undefined' &&
            'showPopover' in HTMLElement.prototype
              ? 'auto'
              : undefined
          }
          onToggle={(event) => {
            if (
              (event as { newState?: string }).newState === 'closed' &&
              !unmountingRef.current
            ) {
              setOpen(false);
              setFlipUp(false);
            }
          }}
          role="listbox"
          aria-activedescendant={
            activeIndex >= 0 ? `${baseId}-option-${activeIndex}` : undefined
          }
          tabIndex={-1}
          className={[styles.menu, flipUp ? styles.menuUp : null]
            .filter(Boolean)
            .join(' ')}
        >
          {options.map((option, index) =>
            option.label === '' ? (
              <div
                key={option.value}
                className={styles.header}
                role="presentation"
              >
                {option.value}
              </div>
            ) : (
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- Enter/Space select the active option via the root keydown handler
              <div
                key={option.value}
                id={`${baseId}-option-${index}`}
                role="option"
                tabIndex={-1}
                aria-selected={option.value === selectedValue}
                aria-disabled={option.disabled || undefined}
                className={[
                  styles.option,
                  index === activeIndex ? styles.active : null,
                  option.value === selectedValue ? styles.selected : null,
                  option.disabled ? styles.disabled : null,
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => {
                  if (!option.disabled) select(option.value);
                }}
                onMouseEnter={() => {
                  if (!option.disabled && option.label !== '')
                    setActiveIndex(index);
                }}
              >
                {option.label}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
