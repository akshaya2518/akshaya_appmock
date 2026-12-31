export interface ParsedUrlResult {
  valid: boolean;
  normalizedUrl?: string;
  protocol?: 'http:' | 'https:';
  hostname?: string;
  pathname?: string;
  isHttps?: boolean;
  error?: string;
}

const SCHEME_REGEX = /^[a-zA-Z][a-zA-Z\d+\-.]*:/;
const HOSTNAME_LABEL_REGEX = /^[a-zA-Z\d](?:[a-zA-Z\d-]{0,61}[a-zA-Z\d])?$/;
const IPV4_REGEX = /^(?:\d{1,3}\.){3}\d{1,3}$/;

function isValidIpv4(host: string): boolean {
  if (!IPV4_REGEX.test(host)) return false;
  return host.split('.').every((part) => {
    const num = Number(part);
    return num >= 0 && num <= 255;
  });
}

function isValidHostname(hostname: string): boolean {
  if (!hostname || hostname.length > 253) return false;
  if (hostname === 'localhost') return true;
  if (isValidIpv4(hostname)) return true;

  const labels = hostname.split('.');
  if (labels.length < 2) return false;

  const tld = labels[labels.length - 1];
  if (!tld || tld.length < 2 || /^\d+$/.test(tld)) return false;

  return labels.every((label) => HOSTNAME_LABEL_REGEX.test(label));
}

export function parseAndValidateUrl(rawInput: string): ParsedUrlResult {
  const trimmed = rawInput.trim();

  if (!trimmed) {
    return { valid: false, error: 'Please enter a website URL.' };
  }

  if (/\s/.test(trimmed)) {
    return { valid: false, error: 'URL must not contain spaces.' };
  }

  const hasScheme = SCHEME_REGEX.test(trimmed);
  if (hasScheme && !/^https?:\/\//i.test(trimmed)) {
    return {
      valid: false,
      error: 'Only http:// and https:// URLs are supported.',
    };
  }

  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { valid: false, error: 'Malformed URL. Please check the address format.' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return {
      valid: false,
      error: 'Only http:// and https:// URLs are supported.',
    };
  }

  if (!isValidHostname(parsed.hostname)) {
    return {
      valid: false,
      error: 'Invalid domain name. Enter a valid website like https://example.com.',
    };
  }

  return {
    valid: true,
    normalizedUrl: parsed.toString(),
    protocol: parsed.protocol,
    hostname: parsed.hostname,
    pathname: parsed.pathname,
    isHttps: parsed.protocol === 'https:',
  };
}
