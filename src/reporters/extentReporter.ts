import type { Reporter, FullConfig, Suite, TestCase, TestResult, TestStep, FullResult } from '@playwright/test/reporter';
import * as fs from 'fs';
import * as path from 'path';

type Row = { id: string; title: string; status: string; duration: number; steps: { title: string; ok: boolean; ms: number }[]; error?: string; shot?: string; tags: string[] };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Extent-style HTML reporter: dashboard summary, per-test steps, failure details and embedded screenshots. */
export default class ExtentReporter implements Reporter {
  private rows: Row[] = [];
  private start = Date.now();
  constructor(private opts: { outputDir?: string; title?: string } = {}) {}
  onBegin(_c: FullConfig, _s: Suite) { this.start = Date.now(); }

  onTestEnd(test: TestCase, result: TestResult) {
    const steps = result.steps.filter(s => s.category === 'test.step').map((s: TestStep) => ({ title: s.title, ok: !s.error, ms: s.duration }));
    const shotAtt = result.attachments.find(a => a.contentType === 'image/png' && a.path);
    const shot = shotAtt?.path && fs.existsSync(shotAtt.path) ? 'data:image/png;base64,' + fs.readFileSync(shotAtt.path).toString('base64') : undefined;
    this.rows.push({
      id: test.title.split(' ')[0], title: test.title, status: result.status === 'passed' ? 'pass' : result.status === 'skipped' ? 'skip' : 'fail',
      duration: result.duration, steps, error: result.error?.message?.replace(/\x1b\[[0-9;]*m/g, ''), shot,
      tags: (test.title.match(/@\w+/g) || [])
    });
  }

  onEnd(result: FullResult) {
    const dir = path.resolve(this.opts.outputDir || 'reports/extent');
    fs.mkdirSync(dir, { recursive: true });
    const pass = this.rows.filter(r => r.status === 'pass').length;
    const fail = this.rows.filter(r => r.status === 'fail').length;
    const skip = this.rows.filter(r => r.status === 'skip').length;
    const total = this.rows.length || 1;
    const pct = Math.round((pass / total) * 100);
    const tests = this.rows.map(r => `
      <details class="test ${r.status}"><summary><span class="badge ${r.status}">${r.status.toUpperCase()}</span> ${esc(r.title)} <span class="ms">${(r.duration / 1000).toFixed(2)}s</span></summary>
        <ul class="steps">${r.steps.map(s => `<li class="${s.ok ? 'pass' : 'fail'}">${s.ok ? '✔' : '✘'} ${esc(s.title)} <span class="ms">${s.ms}ms</span></li>`).join('') || '<li>No explicit steps</li>'}</ul>
        ${r.error ? `<pre class="err">${esc(r.error)}</pre>` : ''}${r.shot ? `<img src="${r.shot}" alt="screenshot">` : ''}
      </details>`).join('');
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(this.opts.title || 'Automation Report')}</title><style>
      body{font-family:system-ui,sans-serif;margin:0;background:#f3f4f6;color:#1f2937}header{background:#1e293b;color:#fff;padding:16px 24px}
      main{max-width:1000px;margin:20px auto;padding:0 16px}.cards{display:flex;gap:12px;margin-bottom:20px}
      .card{flex:1;background:#fff;border-radius:8px;padding:16px;text-align:center;box-shadow:0 1px 3px #0002}.card b{display:block;font-size:30px}
      .pass{color:#15803d}.fail{color:#b91c1c}.skip{color:#a16207}.bar{height:12px;background:#fecaca;border-radius:6px;overflow:hidden}.bar i{display:block;height:100%;background:#22c55e;width:${pct}%}
      details.test{background:#fff;border-radius:8px;margin:8px 0;padding:10px 14px;box-shadow:0 1px 3px #0002;border-left:6px solid #22c55e}details.fail{border-color:#ef4444}details.skip{border-color:#eab308}
      summary{cursor:pointer;font-weight:600}.badge{padding:2px 8px;border-radius:4px;color:#fff;font-size:12px;margin-right:6px}.badge.pass{background:#22c55e}.badge.fail{background:#ef4444}.badge.skip{background:#eab308}
      .ms{color:#6b7280;font-weight:400;font-size:12px;float:right}.steps{list-style:none;padding-left:8px}.err{background:#fef2f2;padding:10px;overflow:auto;white-space:pre-wrap}img{max-width:100%;border:1px solid #ddd}
    </style></head><body><header><h2>${esc(this.opts.title || 'Automation Report')}</h2><small>Run ${new Date(this.start).toLocaleString()} · ${((Date.now() - this.start) / 1000).toFixed(1)}s · overall: ${result.status}</small></header>
    <main><div class="cards"><div class="card"><b>${this.rows.length}</b>Total</div><div class="card pass"><b>${pass}</b>Passed</div><div class="card fail"><b>${fail}</b>Failed</div><div class="card skip"><b>${skip}</b>Skipped</div><div class="card"><b>${pct}%</b>Pass rate</div></div>
    <div class="bar"><i></i></div><h3>Tests</h3>${tests}</main></body></html>`;
    fs.writeFileSync(path.join(dir, 'index.html'), html);
    fs.writeFileSync(path.join(dir, 'results.json'), JSON.stringify({ total: this.rows.length, pass, fail, skip, tests: this.rows.map(({ shot, ...r }) => r) }, null, 2));
    console.log(`\nExtent-style report: ${path.join(dir, 'index.html')}`);
  }
}
