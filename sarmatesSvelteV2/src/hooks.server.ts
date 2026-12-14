import type { Handle } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import jwt from 'jsonwebtoken';
import { env } from '$env/dynamic/private';
import { isLanguage, preferredLanguage } from '$lib/i18n';

const JWT_SECRET = env.JWT_SECRET;

export const handle: Handle = async ({ event, resolve }) => {
    const legacyPaths = ['/', '/live', '/legalMentions', '/privacyPolicy'];
    const path = event.url.pathname.length > 1 ? event.url.pathname.replace(/\/$/, '') : '/';
    if (legacyPaths.includes(path)) {
        const lang = preferredLanguage(event.cookies.get('lang'), event.request.headers.get('accept-language'));
        const destination = `/${lang}${path === '/' ? '' : path}${event.url.search}`;
        return new Response(null, {
            status: 302,
            headers: { location: destination, 'cache-control': 'private, no-store', vary: 'Cookie, Accept-Language' }
        });
    }

    if (event.url.pathname.startsWith('/admin') && event.url.pathname !== '/admin/login') {
        const token = event.cookies.get('token');

        let valid = false;
        if (token && JWT_SECRET) {
            try {
                jwt.verify(token, JWT_SECRET);
                valid = true;
            } catch {
                valid = false;
            }
        }

        if (!valid) {
            event.cookies.delete('token', { path: '/' });
            throw redirect(302, '/admin/login');
        }
    }

    const lang = event.url.pathname.split('/')[1];
    return resolve(event, {
        transformPageChunk: ({ html }) =>
            isLanguage(lang) ? html.replace('id="html-root" lang="en"', `id="html-root" lang="${lang}"`) : html
    });
};