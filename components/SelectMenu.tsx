"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectMenuProps {
  /** Id of the trigger button (pair it with a <label htmlFor>). */
  id: string;
  /** Also used by forms to focus the first invalid field via [name="..."]. */
  name: string;
  value: string;
  options: readonly SelectOption[];
  placeholder: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
  disabled?: boolean;
}

/**
 * Custom dropdown with an animated panel, styled like the other form inputs.
 * Accessible "select-only combobox": button + listbox with aria-activedescendant,
 * arrow keys, Home/End, Enter/Space, Escape, Tab and type-ahead.
 */
export default function SelectMenu({
  id,
  name,
  value,
  options,
  placeholder,
  onChange,
  invalid = false,
  describedBy,
  disabled = false,
}: SelectMenuProps) {
  const uid = useId();
  const listId = `${uid}-list`;
  const optionId = (i: number) => `${uid}-opt-${i}`;

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", time: 0 });

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  // Keep the highlighted option visible while moving with the keyboard.
  useEffect(() => {
    if (open) document.getElementById(`${uid}-opt-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, uid]);

  function openMenu(index = selectedIndex >= 0 ? selectedIndex : 0) {
    if (disabled) return;
    setActive(index);
    setOpen(true);
  }

  function choose(index: number) {
    onChange(options[index].value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function typeAhead(key: string) {
    const now = Date.now();
    typed.current.text = (now - typed.current.time > 600 ? "" : typed.current.text) + key.toLowerCase();
    typed.current.time = now;
    const match = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
    if (match < 0) return;
    if (open) setActive(match);
    else openMenu(match);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (disabled) return;
    const last = options.length - 1;

    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openMenu(e.key === "ArrowUp" ? (selectedIndex >= 0 ? selectedIndex : last) : undefined);
      } else if (e.key.length === 1 && /\S/.test(e.key)) {
        typeAhead(e.key);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(i + 1, last));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) typeAhead(e.key);
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        id={id}
        name={name}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
        className={`flex w-full items-center justify-between gap-3 rounded-[14px] border py-3 pr-3.5 pl-4 text-left text-body-md transition-[color,background-color,border-color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 disabled:opacity-60 ${
          open ? "bg-white" : "bg-surface-low hover:bg-white"
        } ${
          invalid
            ? "border-danger focus-visible:ring-danger-soft"
            : open
              ? "border-lagoon ring-2 ring-sea-soft"
              : "border-outline-soft focus-visible:border-lagoon focus-visible:ring-sea-soft"
        }`}
      >
        <span className={`truncate ${selected ? "text-ink" : "text-ink-muted/60"}`}>{selected?.label ?? placeholder}</span>
        <ChevronDown
          className={`size-5 shrink-0 text-ink-muted transition-transform duration-300 ease-out ${open ? "rotate-180 text-lagoon" : ""}`}
          aria-hidden="true"
        />
      </button>

      {/* Always mounted so it can animate; hidden from interaction when closed. */}
      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-labelledby={id}
        tabIndex={-1}
        className={`absolute inset-x-0 top-full z-30 mt-2 max-h-72 origin-top overflow-auto rounded-[14px] border border-surface-high bg-white p-1.5 shadow-xl shadow-deep/15 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0"
        }`}
      >
        {options.map((option, i) => {
          const isSelected = option.value === value;
          const isActive = open && i === active;
          return (
            <li
              key={option.value}
              id={optionId(i)}
              role="option"
              aria-selected={isSelected}
              onPointerEnter={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault() /* keep focus on the button */}
              onClick={() => choose(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-body-md transition-colors duration-150 ${
                isActive ? "bg-sea-soft text-deep" : "text-ink"
              } ${isSelected ? "font-semibold" : ""}`}
            >
              <span>{option.label}</span>
              <Check
                className={`size-4 shrink-0 text-lagoon transition-opacity duration-150 ${isSelected ? "opacity-100" : "opacity-0"}`}
                aria-hidden="true"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
