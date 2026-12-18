
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Modal from "../../components/common/Modal";

interface Permission {
    id: number;
    name: string;
    codename: string;
    description: string | null;
}

function EditPermission() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [codename, setCodename] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState("");
    const [modalMessage, setModalMessage] = useState("");
    const [modalType, setModalType] = useState<"success" | "error">("error");

    const showModal = (
        title: string,
        message: string,
        type: "success" | "error"
    ) => {
        setModalTitle(title);
        setModalMessage(message);
        setModalType(type);
        setModalOpen(true);
    };

    useEffect(() => {
        const fetchPermission = async () => {
            const accessToken = sessionStorage.getItem("accessToken");

            if (!accessToken) {
                navigate("/login", { replace: true });
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(
                    `http://127.0.0.1:8000/api/permissions/${id}/`,
                    {
                        headers: {
                            Authorization: `Bearer ${accessToken}`,
                        },
                    }
                );

                if (!response.ok) {
                    throw new Error("Unable to fetch permission.");
                }

                const data: Permission = await response.json();

                setName(data.name);
                setCodename(data.codename);
                setDescription(data.description || "");
            } catch (err) {
                showModal(
                    "Loading Failed",
                    err instanceof Error
                        ? err.message
                        : "Unable to load permission details.",
                    "error"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPermission();
    }, [id, navigate]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const accessToken = sessionStorage.getItem("accessToken");

        if (!accessToken) {
            navigate("/login", { replace: true });
            return;
        }

        setSaving(true);

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/permissions/${id}/`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                    },
                    body: JSON.stringify({
                        name,
                        codename,
                        description,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.codename?.[0] ||
                    data.name?.[0] ||
                    data.detail ||
                    "Unable to update permission."
                );
            }

            showModal(
                "Success",
                "Permission updated successfully!",
                "success"
            );
        } catch (err) {
            showModal(
                "Update Failed",
                err instanceof Error
                    ? err.message
                    : "Unable to connect to the backend server.",
                "error"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleModalClose = () => {
        setModalOpen(false);

        if (modalType === "success") {
            navigate("/permissions", { replace: true });
        }
    };

    if (loading) {
        return (
            <div className="common-page">
                Loading permission...
                <Modal
                    isOpen={modalOpen}
                    title={modalTitle}
                    message={modalMessage}
                    type={modalType}
                    onClose={handleModalClose}
                />
            </div>
        );
    }

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h2>Edit Permission</h2>
                    <p>Update system permission information</p>
                </div>
            </div>

            <div className="common-card">
                <h3>Permission Information</h3>

                <form className="common-form" onSubmit={handleSubmit}>
                    <div className="common-form-group">
                        <label>Permission Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Codename</label>
                        <input
                            type="text"
                            value={codename}
                            onChange={(e) => setCodename(e.target.value)}
                            required
                        />
                    </div>

                    <div className="common-form-group common-full-width">
                        <label>Description</label>
                        <textarea
                            rows={4}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="common-form-actions">
                        <Link
                            to="/permissions"
                            className="common-btn common-btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="common-btn common-btn-primary"
                            disabled={saving}
                        >
                            {saving ? "Updating..." : "Update Permission"}
                        </button>
                    </div>
                </form>
            </div>

            <Modal
                isOpen={modalOpen}
                title={modalTitle}
                message={modalMessage}
                type={modalType}
                onClose={handleModalClose}
            />
        </div>
    );
}

export default EditPermission;
