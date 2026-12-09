/** Links of the browse screens, all built from `routes` (src/routes.ts). */
import type { Href } from 'expo-router';

import { routes, type DesignRef } from '@/routes';

import { USER_DESIGN_PREFIX } from './model';

/** S-04b My design detail: /pattern/user:<id> (the /pattern/[id] route shows S-04 or S-04b). */
export const myDesignHref = (id: number): Href => routes.pattern(`${USER_DESIGN_PREFIX}${id}`);

export const catalogRef = (id: string): DesignRef => `catalog:${id}`;
export const userRef = (id: number): DesignRef => `user:${id}`;
