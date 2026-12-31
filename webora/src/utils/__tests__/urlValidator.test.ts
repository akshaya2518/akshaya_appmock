import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseAndValidateUrl } from '../urlValidator.ts';

describe('parseAndValidateUrl', () => {
  it('accepts a valid https URL', () => {
    const result = parseAndValidateUrl('https://example.com/login');
    assert.equal(result.valid, true);
    assert.equal(result.isHttps, true);
    assert.equal(result.protocol, 'https:');
    assert.equal(result.hostname, 'example.com');
    assert.equal(result.pathname, '/login');
  });

  it('accepts a valid http URL and marks isHttps false', () => {
    const result = parseAndValidateUrl('http://example.org');
    assert.equal(result.valid, true);
    assert.equal(result.isHttps, false);
    assert.equal(result.protocol, 'http:');
  });

  it('normalizes bare domains to https', () => {
    const result = parseAndValidateUrl('developer.mozilla.org');
    assert.equal(result.valid, true);
    assert.equal(result.normalizedUrl, 'https://developer.mozilla.org/');
  });

  it('rejects empty input', () => {
    const result = parseAndValidateUrl('   ');
    assert.equal(result.valid, false);
    assert.match(result.error ?? '', /enter a website url/i);
  });

  it('rejects URLs with spaces', () => {
    const result = parseAndValidateUrl('https://bad example.com');
    assert.equal(result.valid, false);
    assert.match(result.error ?? '', /spaces/i);
  });

  it('rejects unsupported schemes like javascript and ftp', () => {
    const jsResult = parseAndValidateUrl('javascript:alert(1)');
    assert.equal(jsResult.valid, false);
    assert.match(jsResult.error ?? '', /http/i);

    const ftpResult = parseAndValidateUrl('ftp://example.com/file');
    assert.equal(ftpResult.valid, false);
    assert.match(ftpResult.error ?? '', /http/i);
  });

  it('rejects malformed URLs and invalid hostnames', () => {
    assert.equal(parseAndValidateUrl('https://').valid, false);
    assert.equal(parseAndValidateUrl('not-a-domain').valid, false);
    assert.equal(parseAndValidateUrl('https://exa..mple.com').valid, false);
    assert.equal(parseAndValidateUrl('http://999.999.999.999').valid, false);
  });

  it('accepts valid IPv4 addresses', () => {
    const result = parseAndValidateUrl('http://192.168.1.1/admin');
    assert.equal(result.valid, true);
    assert.equal(result.hostname, '192.168.1.1');
  });
});
