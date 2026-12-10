/** @jest-environment node */
/**
 * iOS QA run 48275818514: a fresh install opened app/dev/qa3c instead of S-01. With onboarding not done, the root
 * Stack.Protected defaults to the navigator's anchor ((tabs) — itself protected), then to "the first route available",
 * and the new QA routes (app/dev/*, not declared in the Stack) came first. The guard must name its target.
 * (expo-router's renderRouter can't load in this Jest/Node: standard-navigation is ESM-only — so a source check.)
 */
import { readFileSync } from 'fs';
import { join } from 'path';

const layout = readFileSync(join(__dirname, '..', '..', 'app', '_layout.tsx'), 'utf8');

describe('not onboarded: every protected route goes to S-01', () => {
  it('the onboarding guard redirects to /onboarding explicitly', () => {
    expect(layout).toMatch(/<Stack\.Protected guard=\{onboarded\} redirectTo="\/onboarding">/);
  });

  it('it is the only guard (no other Protected that could take its own default)', () => {
    expect(layout.match(/<Stack\.Protected\b/g)).toHaveLength(1);
  });

  it('S-01 itself and the QA routes stay outside the guard (the QA routes complete onboarding)', () => {
    const guarded = layout.slice(layout.indexOf('<Stack.Protected'), layout.indexOf('</Stack.Protected>'));
    expect(guarded).not.toMatch(/name="onboarding"/);
    expect(guarded).not.toMatch(/dev\/(qa3c|sample)/);
  });
});
