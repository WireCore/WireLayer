import { Clipboard } from '@ark-ui/react/clipboard';
import {
    controlIds,
    copyButton as copyButtonRecipe,
    iconButton as iconButtonRecipe,
    type Size,
    type RecipeClasses,
} from '@wirecore/wirelayer-recipes';
import { Check, Copy } from 'lucide-react';
import type { ComponentProps, CSSProperties } from 'react';
import { useTranslations } from '../LocaleProvider/LocaleProvider.js';
import { useRecipe } from '../RecipesProvider/RecipesProvider.js';

export interface CopyButtonProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'value'> {
    /** Text that is copied */
    value: string;
    /** Shows the value next to the button (monospace) */
    showValue?: boolean;
    /** Accessible name, e.g. "Copy IP address" */
    label?: string;
    size?: Size;
    /** The value went to the clipboard (when the check appears), e.g. to note when it was last used */
    onCopied?: () => void;
    className?: string;
    style?: CSSProperties;
    /** Extra classes per part of the component, e.g. { base: "…" } (see the recipe) */
    classes?: RecipeClasses<typeof copyButtonRecipe>;
}

/** Copies the value; the icon turns into a check and "Copied to clipboard" is announced */
export function CopyButton({
    classes,
    value,
    showValue = false,
    label: labelProp,
    size = 'sm',
    onCopied,
    className,
    style,
    ...rest
}: CopyButtonProps) {
    const copyButton = useRecipe('copyButton', copyButtonRecipe, classes);
    const iconButton = useRecipe('iconButton', iconButtonRecipe);
    const styles = copyButton();
    const translations = useTranslations();
    const label = labelProp ?? translations.copyButton.label;
    const look = iconButton({ variant: 'text', size });
    return (
        <Clipboard.Root
            {...rest}
            {...controlIds(rest.id, 'root')}
            value={value}
            onStatusChange={(details) => details.copied && onCopied?.()}
            className={styles.base({ class: className })}
            style={style}
        >
            {showValue && <span className={styles.value()}>{value}</span>}
            <Clipboard.Trigger className={look.base()} aria-label={label}>
                <Clipboard.Indicator copied={<Check className={look.icon()} aria-hidden="true" />}>
                    <Copy className={look.icon()} aria-hidden="true" />
                </Clipboard.Indicator>
            </Clipboard.Trigger>
            <Clipboard.Context>
                {(api) => (
                    <span role="status" className={styles.status()}>
                        {api.copied ? translations.copyButton.copied : ''}
                    </span>
                )}
            </Clipboard.Context>
        </Clipboard.Root>
    );
}
