import type { APIRoute } from 'astro';
import text from '../llms.txt?raw';

export const GET: APIRoute = ({ site }) => new Response(text.replaceAll('{site}', site!.origin));
