
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Modal from "../../components/common/Modal";

function AddPermission() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [codename, setCodename] = useState("");
    const [description, setDescription] = useState("");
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
                "http://127.0.0.1:8000/api/permissions/",
                {
                    method: "POST",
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
                    "Unable to create permission."
                );
            }

            showModal(
                "Success",
                "Permission created successfully!",
                "success"
            );
        } catch (err) {
            showModal(
                "Creation Failed",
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

    return (
        <div className="common-page">
            <div className="common-header">
                <div>
                    <h2>Add Permission</h2>
                    <p>Create a new system permission</p>
                </div>
            </div>

            <div className="common-card">
                <h3>Permission Information</h3>

                <form className="common-form" onSubmit={handleSubmit}>
                    <div className="common-form-group">
                        <label>Permission Name</label>
                        <input
                            type="text"
                            placeholder="Enter permission name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="common-form-group">
                        <label>Codename</label>
                        <input
                            type="text"
                            placeholder="Example: add_user"
                            value={codename}
                            onChange={(e) => setCodename(e.target.value)}
                            required
                        />
                    </div>

                    <div className="common-form-group common-full-width">
                        <label>Description</label>
                        <textarea
                            placeholder="Enter permission description"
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
                            {saving ? "Creating..." : "Create Permission"}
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

export default AddPermission;
