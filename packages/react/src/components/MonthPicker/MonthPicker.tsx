import {
    periodPreset,
    type datePicker,
    type PeriodPreset,
    type PeriodRange,
    type RecipeClasses,
} from '@wirecore/wirelayer-recipes';
import { parseDate, type DateValue } from '@internationalized/date';
import { useState, type CSSProperties } from 'react';
import { DatePickerBase, type CalendarPreset } from '../DatePicker/DatePickerBase.js';
import { useLocale, useTranslations } from '../LocaleProvider/LocaleProvider.js';
import { useLabelForWarning } from '../../utils/label-for.js';

export interface MonthPickerProps<T extends string | PeriodRange | null = string | null> {
    /** Month as "2026-10"; with range { start, end } */
    value?: T;
    defaultValue?: T;
    onValueChange?: (value: T) => void;
    /** Start and end month instead of one */
    range?: boolean;
    /** Earliest month ("2026-01") */
    min?: string;
    /** Latest month ("2027-12") */
    max?: string;
    /** Buttons below the grid: "thisMonth", "lastMonth", "last3Months", "last12Months", "thisQuarter", "lastQuarter", "thisYear" … or own { label, value } */
    presets?: (PeriodPreset | { label: string; value: PeriodRange })[];
    locale?: string;
    disabled?: boolean;
    readOnly?: boolean;
    invalid?: boolean;
    required?: boolean;
    /** With range sent as name[0] and name[1] */
    name?: string;
    /** Text of the empty field, shown until it gets the focus – no replacement for a label */
    placeholder?: string;
    size?: 'sm' | 'md' | 'lg';
    /** Clear button in the field while it has a value */
    clearable?: boolean;
    /** Accessible name without a surrounding Field */
    'aria-label'?: string;
    /** Ids of elements that describe the field, e.g. a hint below it */
    'aria-describedby'?: string;
    /** Id of the field – the (first) date gets it; a `<label for>` cannot name it, use a Field or aria-label */
    id?: string;
    className?: string;
    style?: CSSProperties;
    /** Extra classes per part of the date field, e.g. { control: "…" } (the calendar: RecipesProvider) */
    classes?: RecipeClasses<typeof datePicker>;
}

// The value is the first day of the month; the field and calendar show month and year only
const toMonth = (value: DateValue | undefined) => (value ? value.toString().slice(0, 7) : null);
const fromMonth = (month: string) => parseDate(`${month}-01`);

/** Month field ("10.2026"): type the digits in one go, or pick from the month grid; range: start – end */
export function MonthPicker<T extends string | PeriodRange | null = string | null>({
    value,
    defaultValue,
    onValueChange,
    range = false,
    min,
    max,
    presets,
    locale: localeProp,
    clearable = true,
    'aria-label': ariaLabel,
    'aria-describedby': ariaDescribedby,
    id,
    ...rest
}: MonthPickerProps<T>) {
    useLabelForWarning('MonthPicker', id);
    const localeContext = useLocale();
    const locale = localeProp ?? localeContext.locale;
    const translations = useTranslations();
    const [internal, setInternal] = useState<string | PeriodRange | null>(defaultValue ?? null);
    const current = value === undefined ? internal : value;
    const toDates = (period: string | PeriodRange | null | undefined) =>
        (typeof period === 'string' ? [period] : [period?.start, period?.end])
            .filter((part): part is string => !!part)
            .map(fromMonth);
    const calendarPresets = presets
        ?.map((preset) =>
            typeof preset === 'string'
                ? { label: translations.rangePresets[preset] ?? preset, range: periodPreset(preset, 'month') }
                : { label: preset.label, range: preset.value }
        )
        .filter((preset) => preset.range?.start)
        .map((preset): CalendarPreset => ({
            label: preset.label,
            value: toDates(range ? preset.range : preset.range!.start),
        }));
    return (
        <DatePickerBase
            {...rest}
            mode={range ? 'range' : 'single'}
            period="month"
            dates={toDates(current)}
            onChange={(next) => {
                const result = range
                    ? next.length
                        ? { start: toMonth(next[0]), end: toMonth(next[1]) }
                        : null
                    : toMonth(next[0]);
                if (JSON.stringify(result) === JSON.stringify(current ?? null)) return;
                setInternal(result);
                onValueChange?.(result as T);
            }}
            withTime={false}
            min={min ? fromMonth(min) : undefined}
            max={max ? fromMonth(max).set({ day: 28 }) : undefined}
            locale={locale}
            presets={calendarPresets}
            label={ariaLabel}
            describedby={ariaDescribedby}
            ownId={id}
            hideClear={!clearable}
        />
    );
}
