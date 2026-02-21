import type { Launch, State } from '../types';

export type Action =
	| { type: 'loading' }
	| { type: 'success'; payload: Launch[] }
	| { type: 'error'; payload: string };

export function fetchReducer(state: State, action: Action): State {
	switch (action.type) {
		case 'loading':
			return { ...state, status: 'loading', error: null };
		case 'success':
			return { ...state, data: action.payload, status: 'success', error: null };
		case 'error':
			return { ...state, status: 'error', error: action.payload };
		default:
			return state;
	}
}
