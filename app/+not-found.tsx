import { Redirect, usePathname } from 'expo-router';

import { notFoundTarget } from '@/features/browse/notFound';

/** Unknown path (e.g. hennatrace://library): straight to the matching tab, else Library — never a blank page. */
export default function NotFoundScreen() {
  return <Redirect href={notFoundTarget(usePathname())} />;
}
