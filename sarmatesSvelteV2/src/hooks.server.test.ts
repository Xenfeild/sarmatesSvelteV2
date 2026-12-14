import type { RequestEvent } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';
import { describe, expect, it, vi } from 'vitest';

vi.mock('$env/dynamic/private', () => ({
	env: { JWT_SECRET: 'test-secret' }
}));

import { handle } from './hooks.server';

function makeEvent(path: string, token?: string) {
	const serialize = vi.fn(() => 'token=; Path=/; Max-Age=0');
	const url = new URL(path, 'http://localhost');
	const span = {
		spanContext: () => ({ traceId: '0'.repeat(32), spanId: '0'.repeat(16), traceFlags: 0 }),
		setAttribute() { return this; },
		setAttributes() { return this; },
		addEvent() { return this; },
		addLink() { return this; },
		addLinks() { return this; },
		setStatus() { return this; },
		updateName() { return this; },
		end() {},
		isRecording: () => false,
		recordException() {}
	};
	const event: RequestEvent = {
		url,
		cookies: {
			get: () => token,
			getAll: () => [],
			set: vi.fn(),
			delete: vi.fn(),
			serialize
		},
		fetch,
		getClientAddress: () => '127.0.0.1',
		locals: {},
		params: {},
		platform: undefined,
		request: new Request(url),
		route: { id: null },
		setHeaders: vi.fn(),
		isDataRequest: false,
		isSubRequest: false,
		isRemoteRequest: false,
		tracing: { enabled: false, root: span, current: span }
	};
	const resolve = vi.fn(async () => new Response('OK'));
	return { event, resolve, serialize };
}

describe('admin indexing protection', () => {
	it('marks the login page without changing its response', async () => {
		const { event, resolve } = makeEvent('/admin/login');
		const response = await handle({ event, resolve });

		expect(response.status).toBe(200);
		expect(response.headers.get('x-robots-tag')).toBe('noindex, nofollow');
	});

	it('preserves the protected redirect and cookie removal while marking it noindex', async () => {
		const { event, resolve, serialize } = makeEvent('/admin/news', 'invalid');
		const response = await handle({ event, resolve });

		expect(response.status).toBe(302);
		expect(response.headers.get('location')).toBe('/admin/login');
		expect(response.headers.get('x-robots-tag')).toBe('noindex, nofollow');
		expect(serialize).toHaveBeenCalledWith('token', '', { path: '/', maxAge: 0 });
		expect(response.headers.get('set-cookie')).toBe('token=; Path=/; Max-Age=0');
		expect(resolve).not.toHaveBeenCalled();
	});

	it('marks an authenticated admin page but leaves public pages indexable', async () => {
		const token = jwt.sign({ username: 'test' }, 'test-secret');
		const admin = makeEvent('/admin', token);
		const adminResponse = await handle(admin);
		expect(adminResponse.status).toBe(200);
		expect(adminResponse.headers.get('x-robots-tag')).toBe('noindex, nofollow');

		const publicPage = makeEvent('/fr');
		const publicResponse = await handle(publicPage);
		expect(publicResponse.headers.get('x-robots-tag')).toBeNull();
	});
});
