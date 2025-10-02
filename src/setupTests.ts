import '@testing-library/jest-dom';

// allow using require in this test setup file (Jest environment)
declare const require: any;

// Polyfill for TextEncoder/TextDecoder in Jest (Node environment)
if (typeof (globalThis as any).TextEncoder === 'undefined') {
	// lightweight shim using Node's util where available
	try {
		// eslint-disable-next-line @typescript-eslint/no-var-requires
		const { TextEncoder, TextDecoder } = (require as any)('util');
		(globalThis as any).TextEncoder = TextEncoder;
		(globalThis as any).TextDecoder = TextDecoder;
	} catch (e) {
		// ignore if not available
	}
}

// Optional: provide a basic fetch mock if tests need it
if (typeof (globalThis as any).fetch === 'undefined') {
	(globalThis as any).fetch = () => Promise.resolve({ ok: true, json: () => ({}) });
}
