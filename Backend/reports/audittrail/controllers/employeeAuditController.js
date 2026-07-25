const puppeteer = require("puppeteer");
const employeeAuditService = require("@reports/audittrail/services/employeeAuditService");

const Response = require("@shared/utils/response");
const handleError = require("@shared/utils/errorHandler");

exports.previewEmployeeAuditPdf = async (req, res) => {
    try {
        const { dateFrom, dateTo, subFilterId } = req.query;

        const logs = await employeeAuditService.getEmployeeAuditLogs({
            dateFrom,
            dateTo,
            subFilterId
        });

        const rowsHtml = logs.length === 0 
            ? `<tr><td colspan="5" style="text-align: center; padding: 20px;">No audit logs found.</td></tr>`
            : logs.map(log => {

                const formattedDate = log.created_at && !isNaN(new Date(log.created_at))
                    ? new Date(log.created_at).toISOString().substring(0, 10)
                    : "-";

                const formatJsonValue = (val) => {
                    if (!val) return "-";
                    try {
                        const data = typeof val === "string" ? JSON.parse(val) : val;
                        
                        if (typeof data === "object" && data !== null) {
                            let result = [];
                            
                            for (const [key, value] of Object.entries(data)) {
                                if (key === 'id') continue;
                                if (value === null || value === undefined || value === "") continue;

                                const formattedKey = key
                                    .split('_')
                                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                                    .join(' ');

                                result.push(`${formattedKey}: ${value}`);
                            }
                            
                            return result.length > 0 ? result.join("<br>") : "-";
                        }
                        
                        return String(val);
                    } catch (e) {
                        return String(val);
                    }
                };

                return `
                <tr>
                    <td>${formattedDate}</td>
                    <td>${log.username || "System"}</td>
                    <td><b>${log.action}</b></td>
                    <td style="white-space: pre-wrap;">${formatJsonValue(log.old_values)}</td>
                    <td style="white-space: pre-wrap;">${formatJsonValue(log.new_values)}</td>
                </tr>
            `;
            }).join("");

        const currentDateOnly = new Date().toISOString().substring(0, 10);

        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="utf-8">
                <title>Employee Audit Trail Report</title>
                <style>
                    body {
                        font-family: 'Courier New', Courier, monospace;
                        font-size: 12px;
                        color: #000;
                        margin: 20px;
                        background-color: #fff;
                    }
                    .report-header {
                        text-align: center;
                        border-top: 2px solid #000;
                        border-bottom: 2px solid #000;
                        padding: 8px 0;
                        margin-bottom: 15px;
                    }
                    .report-header h2 {
                        margin: 0;
                        font-size: 13px;
                        font-weight: bold;
                    }
                    .report-header p {
                        margin: 2px 0;
                        font-size: 10px;
                    }
                    .table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-bottom: 20px;
                    }
                    .table th {
                        border-bottom: 2px solid #000;
                        text-align: left;
                        padding: 5px 4px;
                        font-weight: bold;
                        font-size: 10px;
                    }
                    .table td {
                        border-bottom: 1px solid #ddd;
                        padding: 5px 4px;
                        vertical-align: top;
                        word-break: break-all;
                        page-break-inside: avoid;
                        break-inside: avoid;
                    }
                    tr {
                        page-break-inside: avoid;
                        break-inside: avoid;
                    }
                    .report-footer {
                        border-top: 1px solid #000;
                        padding-top: 5px;
                        display: flex;
                        justify-content: space-between;
                        font-size: 9px;
                    }
                </style>
            </head>
            <body>
                <div class="report-header">
                    <h2>SYSTEM AUDIT TRAIL REPORT</h2>
                    <p>Module: HUMAN RESOURCES — EMPLOYEE RECORDS</p>
                    <p>Generated on: ${currentDateOnly}</p>
                </div>

                <table class="table">
                    <thead>
                        <tr>
                            <th style="width: 20%;">Date</th>
                            <th style="width: 15%;">User</th>
                            <th style="width: 10%;">Action</th>
                            <th style="width: 25%;">Old Values</th>
                            <th style="width: 30%;">New Values</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>

                <div class="report-footer">
                    <span>PayFlow Enterprise System</span>
                    <span>Confidential Report</span>
                </div>
            </body>
            </html>
        `;

        const browser = await puppeteer.launch({ headless: "new" });
        const page = await browser.newPage();

        await page.setContent(htmlContent, { waitUntil: "networkidle0" });

        const pdfBuffer = await page.pdf({
            format: "Letter",
            printBackground: true,
            margin: { top: "15mm", bottom: "15mm", left: "15mm", right: "15mm" }
        });

        await browser.close();

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "inline; filename=employee-audit-report.pdf");
        return res.send(pdfBuffer);

    } catch (error) {
        return handleError(res, error, 500);
    }
};