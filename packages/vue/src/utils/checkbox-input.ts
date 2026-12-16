import { useCheckboxGroupContext } from '@ark-ui/vue/checkbox';
import { nextTick } from 'vue';

/**
 * Controlled (alone or by a CheckboxGroup): the browser ticks the hidden input even when the app refuses the change –
 * the returned click handler puts it back after the update
 */
export function useCheckedInputSync(props: { checked?: boolean | 'indeterminate'; value?: string }) {
    const group = useCheckboxGroupContext();
    return (event: MouseEvent) => {
        const input = event.currentTarget as HTMLInputElement;
        nextTick(() => {
            const checked = group && props.value !== undefined ? group.value.isChecked(props.value) : props.checked;
            if (checked === undefined) return;
            input.checked = checked === true;
            input.indeterminate = checked === 'indeterminate';
        });
    };
}
