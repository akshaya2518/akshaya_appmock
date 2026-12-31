import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import type { RiskAssessment } from '../utils';

export interface PdfReportInput {
  assessment: RiskAssessment;
  positives: string[];
  recommendations: string[];
  scannedAt?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildReportHtml({
  assessment,
  positives,
  recommendations,
  scannedAt,
}: PdfReportInput): string {
  const dateLabel = scannedAt ?? new Date().toLocaleString();
  const riskScore = Math.min(100, assessment.riskPoints);
  const riskColor =
    assessment.risk === 'dangerous'
      ? '#E11D48'
      : assessment.risk === 'suspicious'
        ? '#D97706'
        : '#0EA571';

  const indicatorsHtml =
    assessment.indicators.length === 0
      ? '<p style="color:#475569;">No warning indicators were triggered for this URL.</p>'
      : assessment.indicators
          .map(
            (item) => `
        <div class="item">
          <div class="item-header">
            <strong>${escapeHtml(item.title)}</strong>
            <span class="sev">${escapeHtml(item.severity.toUpperCase())}</span>
          </div>
          <p>${escapeHtml(item.detail)}</p>
        </div>`
          )
          .join('');

  const positivesHtml = positives
    .map((p) => `<li>&#10003; ${escapeHtml(p)}</li>`)
    .join('');

  const recsHtml = recommendations
    .map((r) => `<li>&bull; ${escapeHtml(r)}</li>`)
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: Arial, sans-serif; color: #0A192F; margin: 28px; }
    .hero { background: #0A192F; color: #FFFFFF; padding: 20px; border-radius: 10px; border-left: 6px solid #00B8D9; }
    .eyebrow { color: #00E5FF; font-size: 11px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; }
    h1 { margin: 6px 0 4px; font-size: 22px; }
    .meta { color: #CBD5E1; font-size: 12px; margin: 2px 0; }
    .score-card { margin-top: 18px; padding: 16px; border: 1px solid #CBD5E1; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; }
    .score-num { font-size: 32px; font-weight: bold; color: ${riskColor}; }
    .badge { padding: 4px 12px; border-radius: 999px; background: #F1F5F9; color: ${riskColor}; font-weight: bold; font-size: 12px; }
    h2 { font-size: 15px; margin: 20px 0 8px; color: #0A192F; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; }
    .item { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 10px; margin-bottom: 8px; }
    .item-header { display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 4px; }
    .sev { font-size: 11px; font-weight: bold; color: ${riskColor}; }
    p { margin: 4px 0; font-size: 13px; color: #334155; }
    ul { margin: 0; padding-left: 18px; font-size: 13px; color: #334155; }
    li { margin-bottom: 5px; }
    .disclaimer { margin-top: 22px; padding: 12px; background: #F1F5F9; border-radius: 6px; font-size: 11px; color: #475569; }
  </style>
</head>
<body>
  <div class="hero">
    <div class="eyebrow">Webora Cybersecurity Report</div>
    <h1>${escapeHtml(assessment.url)}</h1>
    <div class="meta">Host: ${escapeHtml(assessment.hostname || 'Unknown')}</div>
    <div class="meta">Scan Date: ${escapeHtml(dateLabel)}</div>
  </div>

  <div class="score-card">
    <div>
      <div style="font-size:12px;color:#475569;">Risk Score</div>
      <div class="score-num">${riskScore} / 100</div>
      <div style="font-size:12px;color:#475569;">${escapeHtml(assessment.summary)}</div>
    </div>
    <div class="badge">${escapeHtml(assessment.risk.toUpperCase())}</div>
  </div>

  <h2>Detected Warning Indicators (${assessment.indicators.length})</h2>
  ${indicatorsHtml}

  <h2>Positive Observations</h2>
  <ul>${positivesHtml}</ul>

  <h2>Educational Recommendations</h2>
  <ul>${recsHtml}</ul>

  <div class="disclaimer">
    <strong>Disclaimer:</strong> Webora performs automated heuristic checks for educational and awareness purposes only. Risk scores are indicators and not guaranteed fraud probabilities. Always verify critical links independently.
  </div>
</body>
</html>`;
}

export async function generateAndSharePdfReport(
  input: PdfReportInput
): Promise<string> {
  const html = buildReportHtml(input);
  const { uri } = await Print.printToFileAsync({ html });

  const canShare = await Sharing.isAvailableAsync();
  if (canShare) {
    await Sharing.shareAsync(uri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Share Webora Analysis Report',
      UTI: 'com.adobe.pdf',
    });
  }

  return uri;
}
