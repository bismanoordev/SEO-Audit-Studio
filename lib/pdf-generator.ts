import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

interface ReportData {
  url: string;
  seoScore: number;
  coreWebVitals: Array<{
    label: string;
    value: string;
    unit: string;
    status: string;
    description: string;
  }>;
  technicalIssues: Array<{
    title: string;
    description: string;
    severity: string;
    suggestion: string;
  }>;
}

export const generatePDFReport = async (data: ReportData) => {
  const timestamp = new Date().toLocaleString();
  const fileName = `SEO-Audit-Report-${Date.now()}.pdf`;
  const reportId = Date.now();
  const issueCounts = data.technicalIssues.reduce(
    (counts, issue) => {
      if (issue.severity in counts) {
        counts[issue.severity as keyof typeof counts] += 1;
      }
      return counts;
    },
    { success: 0, warning: 0, error: 0, info: 0 },
  );
  const priorityIssues = data.technicalIssues
    .filter(
      (issue) => issue.severity === "error" || issue.severity === "warning",
    )
    .slice(0, 3);

  const borderColors = {
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6",
  };

  const statusColors = {
    good: "#10b981",
    warning: "#f59e0b",
    poor: "#ef4444",
  };

  const scoreTone = (score: number) => {
    if (score >= 85) return { label: "Excellent", color: "#10b981" };
    if (score >= 70) return { label: "Good", color: "#38bdf8" };
    if (score >= 50) return { label: "Needs Work", color: "#f59e0b" };
    return { label: "Critical", color: "#ef4444" };
  };

  const tone = scoreTone(data.seoScore);

  // Create a temporary container for rendering
  const container = document.createElement("div");
  container.id = "seo-audit-pdf-root";
  container.style.position = "absolute";
  container.style.left = "-9999px";
  container.style.width = "1200px";
  container.style.background =
    "linear-gradient(180deg, #f8fbff 0%, #eef6fb 100%)";
  container.style.padding = "0";
  container.style.fontFamily = "Inter, Arial, sans-serif";
  container.style.lineHeight = "1.6";
  container.style.color = "#333";

  container.innerHTML = `
    <div style="padding: 42px;">
      <div style="background: linear-gradient(135deg, #081222 0%, #0f3050 45%, #0369a1 100%); color: white; padding: 34px 36px; border-radius: 28px; margin-bottom: 28px; box-shadow: 0 24px 60px rgba(2, 8, 23, 0.22); position: relative; overflow: hidden;">
        <div style="position: absolute; inset: 0; background: radial-gradient(circle at top right, rgba(56, 189, 248, 0.24), transparent 38%), radial-gradient(circle at bottom left, rgba(14, 165, 233, 0.18), transparent 32%);"></div>
        <div style="position: relative; display: flex; justify-content: space-between; gap: 24px; align-items: flex-start;">
          <div style="max-width: 640px;">
            <div style="display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.18); font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 18px;">
              SEO Audit Studio Report
            </div>
            <h1 style="font-size: 42px; line-height: 1.05; margin: 0 0 12px 0; letter-spacing: -0.03em;">Website SEO Audit</h1>
            <p style="margin: 0; font-size: 16px; color: rgba(255,255,255,0.82); max-width: 520px;">A clean, decision-ready report with mobile and desktop analysis, technical issues, and recommended fixes.</p>
          </div>
          <div style="min-width: 220px; text-align: right;">
            <div style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.7); margin-bottom: 8px;">Overall Score</div>
            <div style="display: inline-flex; align-items: baseline; gap: 8px; padding: 14px 18px; border-radius: 22px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.16);">
              <span style="font-size: 58px; font-weight: 800; line-height: 1;">${data.seoScore}</span>
              <span style="font-size: 18px; opacity: 0.75;">/100</span>
            </div>
            <div style="margin-top: 10px; font-size: 14px; color: ${tone.color}; font-weight: 700;">${tone.label}</div>
          </div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px;">
        <div style="background: #ffffff; border: 1px solid #d7e5f1; border-radius: 20px; padding: 18px 18px 16px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 8px;">Website</div>
          <div style="font-size: 14px; font-weight: 700; color: #0f172a; word-break: break-all;">${data.url}</div>
        </div>
        <div style="background: #ffffff; border: 1px solid #d7e5f1; border-radius: 20px; padding: 18px 18px 16px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 8px;">Generated</div>
          <div style="font-size: 14px; font-weight: 700; color: #0f172a;">${timestamp}</div>
        </div>
        <div style="background: #ffffff; border: 1px solid #d7e5f1; border-radius: 20px; padding: 18px 18px 16px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 8px;">Report ID</div>
          <div style="font-size: 14px; font-weight: 700; color: #0f172a;">${reportId}</div>
        </div>
        <div style="background: #ffffff; border: 1px solid #d7e5f1; border-radius: 20px; padding: 18px 18px 16px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 8px;">Coverage</div>
          <div style="font-size: 14px; font-weight: 700; color: #0f172a;">Mobile + Desktop</div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px;">
        <div style="background: linear-gradient(180deg, #fff 0%, #fff7ed 100%); border: 1px solid rgba(245, 158, 11, 0.2); border-radius: 20px; padding: 18px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #9a3412; margin-bottom: 8px;">Warnings</div>
          <div style="font-size: 34px; line-height: 1; font-weight: 800; color: #b45309;">${issueCounts.warning}</div>
          <div style="font-size: 12px; color: #92400e; margin-top: 8px;">Items that need attention</div>
        </div>
        <div style="background: linear-gradient(180deg, #fff 0%, #fef2f2 100%); border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 20px; padding: 18px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #991b1b; margin-bottom: 8px;">Errors</div>
          <div style="font-size: 34px; line-height: 1; font-weight: 800; color: #dc2626;">${issueCounts.error}</div>
          <div style="font-size: 12px; color: #991b1b; margin-top: 8px;">Priority fixes before release</div>
        </div>
        <div style="background: linear-gradient(180deg, #fff 0%, #ecfdf5 100%); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 20px; padding: 18px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #065f46; margin-bottom: 8px;">Wins</div>
          <div style="font-size: 34px; line-height: 1; font-weight: 800; color: #059669;">${issueCounts.success}</div>
          <div style="font-size: 12px; color: #065f46; margin-top: 8px;">Checks already in good shape</div>
        </div>
        <div style="background: linear-gradient(180deg, #fff 0%, #eff6ff 100%); border: 1px solid rgba(59, 130, 246, 0.2); border-radius: 20px; padding: 18px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #1d4ed8; margin-bottom: 8px;">Info</div>
          <div style="font-size: 34px; line-height: 1; font-weight: 800; color: #2563eb;">${issueCounts.info}</div>
          <div style="font-size: 12px; color: #1d4ed8; margin-top: 8px;">Neutral observations</div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 24px; margin-bottom: 28px; align-items: stretch;">
        <div style="background: #ffffff; border: 1px solid #d7e5f1; border-radius: 24px; padding: 24px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 18px;">
            <h2 style="font-size: 22px; color: #0f172a; margin: 0;">Core Web Vitals</h2>
            <span style="font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em;">Performance snapshot</span>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px;">
        ${data.coreWebVitals
          .map(
            (vital) => `
          <div style="border: 1px solid #dbe7f2; border-radius: 18px; padding: 18px; background: linear-gradient(180deg, #f8fbff 0%, #eef6fc 100%);">
            <div style="font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 12px;">${vital.label}</div>
            <div style="font-size: 30px; font-weight: 800; color: #0f172a; margin-bottom: 6px;">${vital.value}${vital.unit}</div>
            <div style="font-size: 12px; color: #475569; margin-bottom: 12px; min-height: 44px;">${vital.description}</div>
            <span style="display: inline-block; padding: 5px 12px; border-radius: 999px; font-size: 11px; font-weight: 700; color: white; background: ${statusColors[vital.status as keyof typeof statusColors] || "#3b82f6"};">${vital.status.replace("-", " ").toUpperCase()}</span>
          </div>
        `,
          )
          .join("")}
          </div>
        </div>

        <div style="background: #ffffff; border: 1px solid #d7e5f1; border-radius: 24px; padding: 24px; box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);">
          <h2 style="font-size: 22px; color: #0f172a; margin: 0 0 18px 0;">Audit Summary</h2>
          <div style="display: grid; gap: 14px;">
            <div style="padding: 16px; border-radius: 18px; background: linear-gradient(135deg, rgba(14,165,233,0.12), rgba(59,130,246,0.08)); border: 1px solid rgba(14,165,233,0.18);">
              <div style="font-size: 12px; color: #0f172a; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px;">Priority</div>
              <div style="font-size: 18px; font-weight: 800; color: #0f172a;">Fix errors before warnings</div>
            </div>
            <div style="padding: 16px; border-radius: 18px; background: #f8fbff; border: 1px solid #dbe7f2;">
              <div style="font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px;">Suggested Focus</div>
              <div style="font-size: 16px; font-weight: 700; color: #0f172a;">Meta data, images, and tap targets</div>
            </div>
            <div style="padding: 16px; border-radius: 18px; background: #f8fbff; border: 1px solid #dbe7f2;">
              <div style="font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px;">Result Tone</div>
              <div style="font-size: 16px; font-weight: 700; color: ${tone.color};">${tone.label}</div>
            </div>
          </div>

          <div style="margin-top: 18px; padding-top: 18px; border-top: 1px solid #e2e8f0;">
            <div style="font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 10px;">Top action items</div>
            <div style="display: grid; gap: 10px;">
              ${
                priorityIssues.length > 0
                  ? priorityIssues
                      .map(
                        (issue) => `
                <div style="padding: 12px 14px; border-radius: 14px; background: #f8fbff; border: 1px solid #dbe7f2;">
                  <div style="font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 4px;">${issue.title}</div>
                  <div style="font-size: 12px; color: #475569;">${issue.suggestion}</div>
                </div>
              `,
                      )
                      .join("")
                  : `
                <div style="padding: 12px 14px; border-radius: 14px; background: #f8fbff; border: 1px solid #dbe7f2; font-size: 12px; color: #475569;">
                  No high-priority errors found. Focus on improving the warning-level items next.
                </div>
              `
              }
            </div>
          </div>
        </div>
      </div>

      <div style="margin-bottom: 28px;">
        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 18px;">
          <h2 style="font-size: 22px; color: #0f172a; margin: 0;">Technical SEO Audit</h2>
          <span style="font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em;">Issues and recommendations</span>
        </div>
        <div style="display: grid; gap: 14px;">
        ${data.technicalIssues
          .map((issue) => {
            return `
            <div style="border: 1px solid #dbe7f2; border-left: 6px solid ${borderColors[issue.severity as keyof typeof borderColors] || "#94a3b8"}; border-radius: 18px; padding: 18px 20px; background: #ffffff; page-break-inside: avoid; box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);">
              <div style="display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; margin-bottom: 10px;">
                <div>
                  <div style="font-size: 18px; font-weight: 800; margin-bottom: 6px; color: #0f172a;">${issue.title}</div>
                  <div style="font-size: 13px; color: #475569;">${issue.description}</div>
                </div>
                <span style="display: inline-block; padding: 5px 12px; border-radius: 999px; font-size: 11px; font-weight: 700; color: white; background: ${borderColors[issue.severity as keyof typeof borderColors] || "#94a3b8"}; text-transform: uppercase; letter-spacing: 0.06em;">${issue.severity}</span>
              </div>
              <div style="margin-top: 14px; padding: 12px 14px; border-radius: 14px; background: #f8fbff; border: 1px solid #dbe7f2; font-size: 13px; color: #0f172a;"><strong style="color: #0369a1;">Recommendation:</strong> ${issue.suggestion}</div>
            </div>
          `;
          })
          .join("")}
        </div>
      </div>

      <div style="margin-top: 32px; padding: 18px 22px; border-radius: 18px; border: 1px solid #dbe7f2; background: #ffffff; color: #64748b; font-size: 12px; text-align: center; box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);">
        Generated by SEO Audit Studio. This report is automatically assembled and should be reviewed by an SEO professional before making production changes.
      </div>
    </div>
  `;

  document.body.appendChild(container);

  try {
    // Convert HTML to canvas
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
      onclone: (clonedDocument) => {
        clonedDocument
          .querySelectorAll('style, link[rel="stylesheet"]')
          .forEach((node) => node.remove());

        const clonedContainer =
          clonedDocument.getElementById("seo-audit-pdf-root");
        if (clonedContainer instanceof HTMLElement) {
          clonedContainer.style.position = "absolute";
          clonedContainer.style.left = "0";
          clonedContainer.style.top = "0";
        }
      },
    });

    // Create PDF from canvas
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const pageHeight = 297; // A4 height in mm

    let heightLeft = imgHeight;
    let position = 0;

    // Add image pages
    const imgData = canvas.toDataURL("image/png");

    while (heightLeft > 0) {
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      position -= pageHeight;
      if (heightLeft > 0) {
        pdf.addPage();
      }
    }

    // Save the PDF
    pdf.save(fileName);
  } finally {
    // Clean up
    document.body.removeChild(container);
  }
};
