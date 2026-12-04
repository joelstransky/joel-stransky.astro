import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  return new Response('did:plc:4nl4fp56lllq4cjgkf73rfai', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
