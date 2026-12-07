import * as React from "react";

export interface CommonControlledStateProps<T, Rest extends Array<unknown> = Array<unknown>> {
	value?: T;
	defaultValue?: T;
	onChange?: (value: T, ...args: Rest) => void;
}

export function useControlledState<T, Rest extends Array<unknown> = Array<unknown>>(
	props: CommonControlledStateProps<T, Rest> & { defaultValue: T },
): readonly [T, (next: T, ...args: Rest) => void];
export function useControlledState<T, Rest extends Array<unknown> = Array<unknown>>(
	props: CommonControlledStateProps<T, Rest>,
): readonly [T | undefined, (next: T, ...args: Rest) => void];
export function useControlledState<T, Rest extends Array<unknown> = Array<unknown>>(
	props: CommonControlledStateProps<T, Rest>,
): readonly [T | undefined, (next: T, ...args: Rest) => void] {
	const { value, defaultValue, onChange } = props;

	const [state, setInternalState] = React.useState<T | undefined>(
		value !== undefined ? value : defaultValue,
	);

	// Follow the controlled value: adjust state while rendering rather than in an effect.
	const [previousValue, setPreviousValue] = React.useState(value);
	if (value !== previousValue) {
		setPreviousValue(value);
		if (value !== undefined) {
			setInternalState(value);
		}
	}

	const setState = React.useCallback(
		(next: T, ...args: Rest) => {
			setInternalState(next);
			onChange?.(next, ...args);
		},
		[onChange],
	);

	return [state, setState] as const;
}
