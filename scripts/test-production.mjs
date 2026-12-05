import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

const BASE_URL = (process.env.PROD_URL || 'https://www.mentatcommons.com').replace(/\/$/, '');

const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';
const BOLD = '\x1b[1m';

let passed = 0;
let failed = 0;

function pass(name, detail = '') {
  passed++;
  console.log(`${GREEN}✓ PASS:${RESET} ${name}${detail ? ` (${detail})` : ''}`);
}

function fail(name, reason) {
  failed++;
  console.log(`${RED}✗ FAIL:${RESET} ${name}\n       Reason: ${reason}`);
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function dumpDomWithChrome(url) {
  const binaries = ['google-chrome', 'chromium', 'chromium-browser'];
  for (const bin of binaries) {
    try {
      const { stdout } = await execFileAsync(
        bin,
        [
          '--headless',
          '--disable-gpu',
          '--no-sandbox',
          '--virtual-time-budget=6000',
          '--dump-dom',
          url
        ],
        { maxBuffer: 10 * 1024 * 1024, timeout: 30000 }
      );
      return stdout;
    } catch {
      // Try next binary
    }
  }
  return null;
}

async function run() {
  console.log(`${BOLD}============================================================${RESET}`);
  console.log(`${BOLD}  MENTAT COMMONS PRODUCTION DEPLOYMENT TEST SUITE${RESET}`);
  console.log(`${BOLD}  Target: ${BASE_URL}${RESET}`);
  console.log(`${BOLD}============================================================${RESET}\n`);

  // 1. Page routes HTTP & HTML check
  console.log(`${BOLD}[1/4] Verifying All Public Routes (HTTP 200 & SSR Integrity)...${RESET}`);
  const routes = [
    { path: '/', expect: 'Mentat Commons' },
    { path: '/about', expect: 'Nandhini Anand Jeyahar' },
    { path: '/services', expect: 'Professional Services' },
    { path: '/services/ai-strategy', expect: 'AI Strategy' },
    { path: '/services/mlops', expect: 'MLOps' },
    { path: '/portfolio', expect: 'Mentat Commons' },
    { path: '/training', expect: 'Collaborative Consulting' },
    { path: '/organizational-systems', expect: 'Organizational Systems' },
    { path: '/organizational-systems/responsibility-without-control', expect: 'Responsibility' },
    { path: '/narrative', expect: 'Speculative Systems Research' },
    { path: '/faq', expect: 'Frequently Asked Questions' },
    { path: '/career', expect: 'Career Knowledge Base' },
    { path: '/copilot', expect: 'Career Application Copilot' },
    { path: '/links', expect: 'Mentat Commons' },
    { path: '/contact', expect: 'Contact' },
    { path: '/core', expect: 'Sensemaking' },
    { path: '/axis1', expect: 'Axis I' },
    { path: '/axis2', expect: 'Axis II' },
  ];

  for (const r of routes) {
    const url = `${BASE_URL}${r.path}`;
    try {
      const res = await fetchWithTimeout(url);
      const html = await res.text();
      if (res.status !== 200) {
        fail(`GET ${r.path}`, `Expected HTTP 200, got ${res.status}`);
      } else if (html.includes('Application error: a client-side exception') || html.includes('__next_error__')) {
        fail(`GET ${r.path}`, 'Next.js error boundary rendered in SSR response');
      } else if (!html.includes(r.expect)) {
        fail(`GET ${r.path}`, `Expected content "${r.expect}" not found in HTML`);
      } else {
        pass(`GET ${r.path}`, `HTTP 200`);
      }
    } catch (err) {
      fail(`GET ${r.path}`, err.message);
    }
  }

  // 2. API Endpoints & Project Links Check
  console.log(`\n${BOLD}[2/4] Verifying Production API Endpoints & Portfolio Data...${RESET}`);
  try {
    const res = await fetchWithTimeout(`${BASE_URL}/api/ckb/data`);
    if (res.status !== 200) {
      fail('GET /api/ckb/data', `Status ${res.status}`);
    } else {
      const ckb = await res.json();
      const projects = ckb.projects || [];
      const expectedProjects = [
        { id: 'proj-axelrod', url: 'https://axelrod-razor.pages.dev/' },
        { id: 'proj-social-animals', url: 'https://p01--human-zoon--h9hm4gz6b7gt.code.run/' },
        { id: 'proj-morphogenesis', url: 'https://morphogenesis-fractal-engine.fly.dev/' }
      ];

      pass('GET /api/ckb/data', `${projects.length} projects loaded`);

      for (const exp of expectedProjects) {
        const found = projects.find(p => p.id === exp.id);
        if (!found) {
          fail(`Project presence: ${exp.id}`, 'Missing from production /api/ckb/data');
        } else {
          const hasUrl = (found.links || []).some(l => l.url === exp.url);
          if (!hasUrl) {
            fail(`Project link: ${exp.id}`, `Expected link ${exp.url}, got ${JSON.stringify(found.links)}`);
          } else {
            pass(`Project & live URL verified: ${exp.id}`, exp.url);
          }
        }
      }
    }
  } catch (err) {
    fail('GET /api/ckb/data', err.message);
  }

  try {
    const res = await fetchWithTimeout(`${BASE_URL}/api/ckb/graph`);
    if (res.status !== 200) {
      fail('GET /api/ckb/graph', `Status ${res.status}`);
    } else {
      const graph = await res.json();
      if ((graph.nodes || []).length > 0 && (graph.edges || []).length > 0) {
        pass('GET /api/ckb/graph', `${graph.nodes.length} nodes, ${graph.edges.length} edges`);
      } else {
        fail('GET /api/ckb/graph', 'Graph nodes or edges empty');
      }
    }
  } catch (err) {
    fail('GET /api/ckb/graph', err.message);
  }

  try {
    const res = await fetchWithTimeout(`${BASE_URL}/api/ckb/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'query', query: 'technical leadership' })
    });
    if (res.status !== 200) {
      fail('POST /api/ckb/query', `Status ${res.status}`);
    } else {
      const data = await res.json();
      if (data.answer && data.answer.length > 20) {
        pass('POST /api/ckb/query', 'Returned grounded RAG answer');
      } else {
        fail('POST /api/ckb/query', 'Empty or invalid answer payload');
      }
    }
  } catch (err) {
    fail('POST /api/ckb/query', err.message);
  }

  // 3. Static Assets & External Portfolio Targets
  console.log(`\n${BOLD}[3/4] Verifying Static Assets, Sitemap & Live External Project Targets...${RESET}`);
  const assetUrls = [
    `${BASE_URL}/images/axelrod/landing.png`,
    `${BASE_URL}/images/morphogenesis/stage_1_recursion.png`,
    `${BASE_URL}/images/social-animals/loop_1_start.jpg`,
    `${BASE_URL}/sitemap.xml`,
    `${BASE_URL}/robots.txt`,
    'https://axelrod-razor.pages.dev/',
    'https://morphogenesis-fractal-engine.fly.dev/',
    'https://p01--human-zoon--h9hm4gz6b7gt.code.run/'
  ];

  for (const url of assetUrls) {
    try {
      const res = await fetchWithTimeout(url, { method: 'GET' }, 15000);
      if (res.status >= 200 && res.status < 400) {
        pass(`Resource reachable: ${url}`, `HTTP ${res.status}`);
      } else {
        fail(`Resource reachable: ${url}`, `HTTP ${res.status}`);
      }
    } catch (err) {
      fail(`Resource reachable: ${url}`, err.message);
    }
  }

  // 4. Headless Chrome Hydrated DOM Tests
  console.log(`\n${BOLD}[4/4] Verifying Hydrated Client DOM via Headless Browser...${RESET}`);
  const portfolioDom = await dumpDomWithChrome(`${BASE_URL}/portfolio`);
  if (!portfolioDom) {
    console.log(`${YELLOW}! SKIP:${RESET} Headless Chrome not available in environment; skipping DOM hydration checks.`);
  } else {
    const checks = [
      {
        name: 'Portfolio page hydrates case study cards',
        url: `${BASE_URL}/portfolio`,
        dom: portfolioDom,
        assert: (d) =>
          d.includes("Axelrod's Razor") &&
          d.includes('Social Animals (HumanZoo)') &&
          d.includes('Morphogenesis') &&
          d.includes('https://axelrod-razor.pages.dev/')
      },
      {
        name: "Portfolio deep link (?id=proj-axelrod) renders detail view & Cloudflare link",
        url: `${BASE_URL}/portfolio?id=proj-axelrod`,
        assert: (d) =>
          d.includes('https://axelrod-razor.pages.dev/') &&
          d.includes('/images/axelrod/landing.png') &&
          d.includes('Back to Case Studies')
      },
      {
        name: 'Narrative Research page hydrates MeWe chapters',
        url: `${BASE_URL}/narrative`,
        assert: (d) =>
          d.includes('AI-Assisted Speculative Research') &&
          !d.includes('No narrative chapters available')
      },
      {
        name: 'Career Explorer hydrates index & default node',
        url: `${BASE_URL}/career`,
        assert: (d) =>
          d.includes("Axelrod's Razor") &&
          d.includes('Related Entities')
      },
      {
        name: 'Active header nav highlights current route',
        url: `${BASE_URL}/portfolio`,
        dom: portfolioDom,
        assert: (d) =>
          d.includes('aria-current="page"')
      }
    ];

    for (const c of checks) {
      try {
        const dom = c.dom || (await dumpDomWithChrome(c.url));
        if (!dom) {
          fail(c.name, 'Chrome returned empty DOM');
        } else if (c.assert(dom)) {
          pass(c.name);
        } else {
          fail(c.name, `DOM assertions failed for ${c.url}`);
        }
      } catch (err) {
        fail(c.name, err.message);
      }
    }
  }

  console.log(`\n${BOLD}============================================================${RESET}`);
  console.log(`Summary: ${GREEN}${passed} passed${RESET}, ${failed > 0 ? RED : GREEN}${failed} failed${RESET}`);
  if (failed > 0) {
    process.exit(1);
  }
}

run();
