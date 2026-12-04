import type { APIRoute } from 'astro';
import config from '../../admin/config.yml?raw';

export function getStaticPaths() {
  return import.meta.env.DEV ? [{ params: { name: 'config' } }] : [];
}

export const GET: APIRoute = () => {
  if (!import.meta.env.DEV) return new Response(null, { status: 404 });
  return new Response(config, {
    headers: { 'Content-Type': 'application/yaml; charset=utf-8', 'Cache-Control': 'no-store' },
  });
};
