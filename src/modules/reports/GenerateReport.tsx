
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Project {
    id: number;
    project_name: string;
}

interface ReportHistory {
    id: number;
    report_name: string;
    report_type: string;
    export_format: string;
    generated_by: string | null;
    file: string;
    generated_at: string;
}

function GenerateReport() {
    const navigate = useNavigate();
    const token = sessionStorage.getItem("accessToken");

    const [projects, setProjects] = useState<Project[]>([]);
    const [reportName, setReportName] = useState("");
    const [reportType, setReportType] = useState("");
    const [project, setProject] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [exportFormat, setExportFormat] = useState("pdf");

    const [loading, setLoading] = useState(false);
    const [fetchingProjects, setFetchingProjects] = useState(true);

    const [reports, setReports] = useState<ReportHistory[]>([]);
    const [fetchingReports, setFetchingReports] = useState(true);
    const [downloadingId, setDownloadingId] = useState<number | null>(null);
    const [refreshHistory, setRefreshHistory] = useState(0);

    const [modalOpen, setModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalMessage, setModalMessage] = useState("");
    const [modalType, setModalType] = useState<"success" | "error">("error");
    const [navigateAfterModal, setNavigateAfterModal] = useState(false);

    const showModal = (
        title: string,
        message: string,
        type: "success" | "error",
        navigateAfterClose = false
    ) => {
        setModalTitle(title);
        setModalMessage(message);
        setModalType(type);
        setNavigateAfterModal(navigateAfterClose);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);

        if (navigateAfterModal) {
            setNavigateAfterModal(false);
            navigate("/reports", { replace: true });
        }
    };

    // Check authentication
    useEffect(() => {
        if (!token) {
            navigate("/login", { replace: true });
        }
    }, [token, navigate]);

    // Fetch projects
    useEffect(() => {
        if (!token) {
            setFetchingProjects(false);
            return;
        }

        const fetchProjects = async () => {
            try {
                const response = await fetch(
                    "http://127.0.0.1:8000/api/projects/",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to load projects.");
                }

                const data = await response.json();
                setProjects(data);
            } catch (err) {
                showModal(
                    "Project Loading Failed",
                    err instanceof Error
                        ? err.message
                        : "Something went wrong while loading projects.",
                    "error"
                );
            } finally {
                setFetchingProjects(false);
            }
        };

        fetchProjects();
    }, [token]);

    // Fetch report history
    useEffect(() => {
        if (!token) {
            setFetchingReports(false);
            return;
        }

        const fetchReportHistory = async () => {
            setFetchingReports(true);

            try {
                const response = await fetch(
                    "http://127.0.0.1:8000/api/reports/",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to load report history.");
                }

                const data = await response.json();
                setReports(Array.isArray(data) ? data : data.results || []);
            } catch (err) {
                showModal(
                    "Report History Failed",
                    err instanceof Error
                        ? err.message
                        : "Failed to load report history.",
                    "error"
                );
            } finally {
                setFetchingReports(false);
            }
        };

        fetchReportHistory();
    }, [token, refreshHistory]);

    // Generate report
    const handleGenerateReport = async (
        e: FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (!reportName.trim() || !reportType) {
            showModal(
                "Validation Error",
                "Please enter report name and select report type.",
                "error"
            );
            return;
        }

        if (startDate && endDate && startDate > endDate) {
            showModal(
                "Validation Error",
                "Start date cannot be later than end date.",
                "error"
            );
            return;
        }

        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/reports/generate/",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        report_name: reportName,
                        report_type: reportType,
                        project: project ? Number(project) : null,
                        start_date: startDate || null,
                        end_date: endDate || null,
                        export_format: exportFormat,
                    }),
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(JSON.stringify(errorData));
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = `${reportName}.${exportFormat === "excel" ? "xlsx" : exportFormat}`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);

            setRefreshHistory((previous) => previous + 1);

            setReportName("");
            setReportType("");
            setProject("");
            setStartDate("");
            setEndDate("");
            setExportFormat("pdf");

            showModal(
                "Report Generated",
                "Report generated and downloaded successfully!",
                "success"
            );
        } catch (err) {
            showModal(
                "Report Generation Failed",
                err instanceof Error
                    ? err.message
                    : "Failed to generate report.",
                "error"
            );
        } finally {
            setLoading(false);
        }
    };

    // Download an existing report
    const handleDownloadReport = async (report: ReportHistory) => {
        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        setDownloadingId(report.id);

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/reports/${report.id}/download/`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error("Failed to download report.");
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;

            const extension =
                report.export_format === "excel"
                    ? "xlsx"
                    : report.export_format;

            link.download = `${report.report_name}.${extension}`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);
        } catch (err) {
            showModal(
                "Download Failed",
                err instanceof Error
                    ? err.message
                    : "Failed to download report.",
                "error"
            );
        } finally {
            setDownloadingId(null);
        }
    };

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h1>Generate Report</h1>
                    <p>Enter the details to generate a report.</p>
                </div>

                <div className="admin-profile">Admin</div>
            </div>

            {/* Generate Report Form */}
            <div className="common-card">
                <div className="common-section-header">
                    <h3>Report Information</h3>
                </div>

                <form
                    className="common-form"
                    onSubmit={handleGenerateReport}
                >
                    <div className="common-form-group">
                        <label>Report Name</label>
                        <input
                            type="text"
                            placeholder="Enter report name"
                            value={reportName}
                            onChange={(e) => setReportName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Report Type</label>
                        <select
                            value={reportType}
                            onChange={(e) => setReportType(e.target.value)}
                            required
                        >
                            <option value="">Select Report Type</option>
                            <option value="project">Project Report</option>
                            <option value="financial">Financial Report</option>
                            <option value="worker">Worker Report</option>
                            <option value="material">Material Report</option>
                            <option value="payment">Payment Report</option>
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Project</label>
                        <select
                            value={project}
                            onChange={(e) => setProject(e.target.value)}
                            disabled={fetchingProjects}
                        >
                            <option value="">All Projects</option>

                            {projects.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.project_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="common-form-group">
                        <label>Start Date</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>

                    <div className="common-form-group">
                        <label>End Date</label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Export Format</label>
                        <select
                            value={exportFormat}
                            onChange={(e) => setExportFormat(e.target.value)}
                        >
                            <option value="pdf">PDF</option>
                            <option value="excel">Excel</option>
                            <option value="csv">CSV</option>
                        </select>
                    </div>

                    <div className="common-form-actions common-full-width">
                        <Link
                            to="/reports"
                            className="common-btn common-btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="common-btn common-btn-primary"
                            disabled={loading}
                        >
                            {loading ? "Generating..." : "Generate Report"}
                        </button>
                    </div>
                </form>
            </div>

            {/* Report History */}
            <div className="common-card" style={{ marginTop: "24px" }}>
                <div className="common-section-header">
                    <h3>Report History</h3>

                    <button
                        type="button"
                        className="common-btn common-btn-secondary"
                        onClick={() =>
                            setRefreshHistory((previous) => previous + 1)
                        }
                    >
                        Refresh
                    </button>
                </div>

                {fetchingReports ? (
                    <p>Loading report history...</p>
                ) : reports.length === 0 ? (
                    <p>No reports have been generated yet.</p>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table
                            style={{
                                width: "100%",
                                borderCollapse: "collapse",
                                textAlign: "left",
                            }}
                        >
                            <thead>
                                <tr>
                                    <th style={{ padding: "12px" }}>ID</th>
                                    <th style={{ padding: "12px" }}>Report Name</th>
                                    <th style={{ padding: "12px" }}>Report Type</th>
                                    <th style={{ padding: "12px" }}>Format</th>
                                    <th style={{ padding: "12px" }}>Generated By</th>
                                    <th style={{ padding: "12px" }}>Generated At</th>
                                    <th style={{ padding: "12px" }}>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {reports.map((report) => (
                                    <tr key={report.id}>
                                        <td style={{ padding: "12px" }}>
                                            {report.id}
                                        </td>

                                        <td style={{ padding: "12px" }}>
                                            {report.report_name}
                                        </td>

                                        <td style={{ padding: "12px" }}>
                                            {report.report_type}
                                        </td>

                                        <td style={{ padding: "12px" }}>
                                            {report.export_format.toUpperCase()}
                                        </td>

                                        <td style={{ padding: "12px" }}>
                                            {report.generated_by || "Unknown"}
                                        </td>

                                        <td style={{ padding: "12px" }}>
                                            {new Date(
                                                report.generated_at
                                            ).toLocaleString()}
                                        </td>

                                        <td style={{ padding: "12px" }}>
                                            <button
                                                type="button"
                                                className="common-btn common-btn-primary"
                                                onClick={() =>
                                                    handleDownloadReport(report)
                                                }
                                                disabled={
                                                    downloadingId === report.id
                                                }
                                            >
                                                {downloadingId === report.id
                                                    ? "Downloading..."
                                                    : "Download"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <Modal
                isOpen={modalOpen}
                title={modalTitle}
                message={modalMessage}
                type={modalType}
                onClose={closeModal}
            />
        </div>
    );
}

export default GenerateReport;
