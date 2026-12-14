// Everything the profile says, in one place. The renderers only draw it.
// Public name only: Tiago Vilas Boas.

export const LINKS = [
  { key: 'linkedin', label: 'LinkedIn', handle: 'in/tiagovilasboas', url: 'https://www.linkedin.com/in/tiagovilasboas/' },
  { key: 'devto', label: 'DEV.to', handle: '@tiagovilasboas', url: 'https://dev.to/tiagovilasboas' },
  { key: 'downshift', label: 'Downshift', handle: 'downshift-ai.app', url: 'https://downshift-ai.app/' },
  { key: 'sponsor', label: 'Sponsor', handle: 'support my oss', url: 'https://github.com/sponsors/tiagovilasboas' },
];

export const DOWNSHIFT = {
  url: 'https://downshift-ai.app/',
  repo: 'tiagovilasboas/downshift-ai',
  tagline: 'Cut the token waste in Claude Code, Codex and other coding agents: compact command output, keep every failure, run each subagent on the model you choose.',
  demo: [
    ['$ go test ./internal/...', '# ~4 KB to say everything passed'],
    ['Go test: PASS (53 packages ok, 4 without tests)', '# ~1 KB, same verdict'],
  ],
  install: 'brew install tiagovilasboas/tap/downshift',
  honest: '202-fixture benchmark: -72.8% bytes. 30 days of my own use: about half of compacted output cut, under 1% of main-session input. Tokens, never dollars.',
};

export const IMPACT = [
  {
    title: 'A real IDOR caught before production',
    sub: 'An AppSec prompt with a strict audit contract: 1 of 174 routes failed. Hardening also reported to Formbricks, Dub and Cal.com.',
    url: 'https://dev.to/tiagovilasboas/prompt-appsec-4-gaps-autorizacao-1k77',
  },
  {
    title: '+10% checkout sales in a month',
    sub: 'After finding why the campaign broke at the moment of payment.',
    url: 'https://dev.to/tiagovilasboas/10-de-conversao-no-checkout-no-mes-a-campanha-quebrava-na-hora-de-pagar-5566',
  },
  {
    title: 'A frontend observability contract adopted by the squads',
    sub: 'The same error and personal-data protection pattern in every front, with an open guide any squad can copy.',
    url: 'https://dev.to/tiagovilasboas/observabilidade-no-frontend-o-http-200-esconde-900-catch-vazios-53jd',
  },  {
    title: 'A full PWA game shipped in one day',
    sub: 'Claude Code inside a harness: 2,700 lines of vanilla JS, and a Playwright bot playtested it and found 16 issues before release.',
    url: 'https://dev.to/tiagovilasboas/i-built-a-full-pwa-game-in-one-day-with-claude-opus-55-and-claude-code-here-is-the-real-token-41p7',
  },
];

// Open source: the strongest merged PRs first, then a link to all of them.
export const OSS = {
  featured: ['openai-agents-python', 'TanStack Query', 'rspack', 'gosec'],
  max: 4,
  all: {
    label: 'all',
    text: 'every merged PR to projects I do not own',
    url: 'https://github.com/pulls?q=is%3Apr+author%3Atiagovilasboas+is%3Amerged+-user%3Atiagovilasboas',
  },
};
