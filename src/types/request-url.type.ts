import type { HttpMethod } from './http-methods.type.ts';

export type RequestUrl = `${HttpMethod} ${string}`;
