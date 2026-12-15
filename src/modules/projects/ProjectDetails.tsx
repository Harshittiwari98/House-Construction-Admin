
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

interface Project {
  id: number;
  project_name: string;
  customer: number;
  project_location: string;
  project_budget: string;
  start_date: string;
  expected_completion_date: string;
  project_description: string;
  status: string;
}

interface Customer {
  id: number;
  customer_name: string;
}

function ProjectDetails() {
  const { id } = useParams();

  const [project, setProject] = useState<Project | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        const token = sessionStorage.getItem("accessToken");

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [projectResponse, customerResponse] = await Promise.all([
          fetch(`http://127.0.0.1:8000/api/projects/${id}/`, { headers }),
          fetch("http://127.0.0.1:8000/api/customers/", { headers }),
        ]);

        if (!projectResponse.ok || !customerResponse.ok) {
          throw new Error("Failed to fetch project details.");
        }

        const projectData = await projectResponse.json();
        const customerData: Customer[] = await customerResponse.json();

        setProject(projectData);

        const selectedCustomer = customerData.find(
          (item) => item.id === projectData.customer
        );

        setCustomer(selectedCustomer || null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetails();
  }, [id]);

  if (loading) {
    return <div className="common-page">Loading project details...</div>;
  }

  if (error || !project) {
    return (
      <div className="common-page">
        <p>{error || "Project not found."}</p>
        <Link to="/projects">Back to Projects</Link>
      </div>
    );
  }

  return (
    <div className="common-page">
      <div className="common-header">
        <div>
          <h2>Project Details</h2>
          <p>View complete construction project information</p>
        </div>

        <Link to="/projects" className="common-btn common-btn-secondary">
          Back to Projects
        </Link>
      </div>

      <div className="common-card">
        <h3>{project.project_name}</h3>

        <div className="common-form">
          <div className="common-form-group">
            <label>Project ID</label>
            <p>{project.id}</p>
          </div>

          <div className="common-form-group">
            <label>Customer Name</label>
            <p>{customer?.customer_name || "Customer not found"}</p>
          </div>

          <div className="common-form-group">
            <label>Project Location</label>
            <p>{project.project_location}</p>
          </div>

          <div className="common-form-group">
            <label>Project Budget</label>
            <p>₹ {project.project_budget}</p>
          </div>

          <div className="common-form-group">
            <label>Start Date</label>
            <p>{project.start_date}</p>
          </div>

          <div className="common-form-group">
            <label>Expected Completion Date</label>
            <p>{project.expected_completion_date}</p>
          </div>

          <div className="common-form-group">
            <label>Project Status</label>
            <p>{project.status}</p>
          </div>

          <div className="common-form-group common-full-width">
            <label>Project Description</label>
            <p>{project.project_description || "No description available."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
