/*
 * From Uiverse.io by gleydson_9898 - https://uiverse.io/gleydson_9898/new-treefrog-13
 * MIT License, Copyright (c) gleydson_9898 (Gleydson Dyego)
 */
import React, { Fragment, useId } from "react";
import { cn } from "@/lib/utils";
import styles from "./liquid-tabs.module.css";

/**
 * A segmented control built on native radios, so arrow keys work. The slider
 * glides to the selected option.
 *
 * `options` is a list of `{ value, label, shortLabel?, icon? }`. Labels never
 * wrap, so give a long one a `shortLabel` for phones.
 */
export function LiquidTabs({
  options,
  value,
  onChange,
  disabled = false,
  compact = false,
  className,
  ...groupProps
}) {
  // Unique per instance, or two controls would share one radio group.
  const name = useId();
  const index = options.findIndex((option) => option.value === value);

  return (
    <div
      role="radiogroup"
      className={cn(styles.group, compact && styles.compact, className)}
      style={{ "--count": options.length, "--index": Math.max(index, 0) }}
      {...groupProps}
    >
      {options.map(({ value: optionValue, label, shortLabel, icon: Icon }) => {
        const id = `${name}-${optionValue}`;
        return (
          <Fragment key={optionValue}>
            <input
              type="radio"
              id={id}
              name={name}
              value={optionValue}
              checked={value === optionValue}
              onChange={() => onChange(optionValue)}
              disabled={disabled}
              className={styles.input}
            />
            <label htmlFor={id} className={styles.label}>
              {Icon && <Icon size={15} className="shrink-0" />}
              {shortLabel ? (
                <>
                  <span className="sm:hidden">{shortLabel}</span>
                  <span className="hidden sm:inline">{label}</span>
                </>
              ) : (
                label
              )}
            </label>
          </Fragment>
        );
      })}
      {index >= 0 && <div aria-hidden="true" className={styles.slider} />}
    </div>
  );
}
