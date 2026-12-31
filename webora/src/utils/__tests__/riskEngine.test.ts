import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { evaluateWebsiteRisk } from '../riskEngine.ts';

describe('evaluateWebsiteRisk', () => {
  it('marks a legitimate https site as safe', () => {
    const result = evaluateWebsiteRisk('https://developer.mozilla.org/en-US/');
    assert.equal(result.risk, 'safe');
    assert.equal(result.score, 100);
    assert.equal(result.indicators.length, 0);
  });

  it('detects misspelled domains (typosquatting)', () => {
    const result = evaluateWebsiteRisk('https://paypa1.com/login');
    assert.ok(result.indicators.some((i) => i.code === 'MISSPELLED_DOMAIN'));
    assert.notEqual(result.risk, 'safe');
  });

  it('detects suspicious subdomains containing a brand name', () => {
    const result = evaluateWebsiteRisk('https://paypal.com.verify.evil-example.net');
    assert.ok(result.indicators.some((i) => i.code === 'SUSPICIOUS_SUBDOMAIN'));
    assert.equal(result.risk, 'dangerous');
  });

  it('detects IP-based URLs', () => {
    const result = evaluateWebsiteRisk('http://192.168.1.10/login');
    assert.ok(result.indicators.some((i) => i.code === 'IP_ADDRESS'));
    assert.ok(result.indicators.some((i) => i.code === 'INSECURE_HTTP'));
    assert.equal(result.risk, 'dangerous');
  });

  it('detects unusual characters such as @ and punycode', () => {
    const atResult = evaluateWebsiteRisk('https://google.com@evil.org');
    assert.ok(atResult.indicators.some((i) => i.code === 'UNUSUAL_CHARACTERS'));

    const punyResult = evaluateWebsiteRisk('https://xn--pple-43d.com');
    assert.ok(punyResult.indicators.some((i) => i.code === 'UNUSUAL_CHARACTERS'));
  });

  it('detects misleading domains embedding a known brand', () => {
    const result = evaluateWebsiteRisk('https://secure-amazon-refund.com');
    assert.ok(result.indicators.some((i) => i.code === 'MISLEADING_DOMAIN'));
    assert.notEqual(result.risk, 'safe');
  });

  it('detects URL shorteners', () => {
    const result = evaluateWebsiteRisk('https://bit.ly/3xYzAbC');
    assert.ok(result.indicators.some((i) => i.code === 'URL_SHORTENER'));
    assert.equal(result.risk, 'suspicious');
  });

  it('detects risky TLDs and sensitive keywords', () => {
    const result = evaluateWebsiteRisk('http://account-verify-now.xyz/password');
    assert.ok(result.indicators.some((i) => i.code === 'RISKY_TLD'));
    assert.ok(result.indicators.some((i) => i.code === 'SUSPICIOUS_KEYWORD'));
    assert.equal(result.risk, 'dangerous');
  });
});
