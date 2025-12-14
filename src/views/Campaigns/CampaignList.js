import React, { useState, useEffect } from "react";
import { Badge, Button, Form, Row, Col } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { getCampaigns, deleteCampaign } from "../../Apis/Campaign";
import { ReactComponent as EditIcon } from "../../assets/img/edit.svg";
import { ReactComponent as DeleteIcon } from "../../assets/img/delete.svg";
import { ReactComponent as Detailicon } from "../../assets/img/detailicon.svg";
import DeletePopup from "components/DeletePopup.";
import "../../views/UserManagement/style.css";
import "../../views/UserManagement/table.css";

function CampaignList() {
  const history = useHistory();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState("");
  const [deleteName, setDeleteName] = useState("");
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCampaigns: 0,
  });
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    status: "",
    sortBy: "createdAt:desc",
  });

  useEffect(() => {
    fetchCampaigns();
  }, [filters]);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      
      if (filters.page) queryParams.append("page", filters.page);
      if (filters.limit) queryParams.append("limit", filters.limit);
      if (filters.status) queryParams.append("status", filters.status);
      if (filters.sortBy) queryParams.append("sortBy", filters.sortBy);

      const response = await getCampaigns(queryParams.toString());

      if (response && response.data) {
        setCampaigns(response.data);
        if (response.pagination) {
          setPagination(response.pagination);
        }
      } else if (response && response.error) {
        toast.error(response.error || "Failed to fetch campaigns");
      }
    } catch (error) {
      console.error("Error fetching campaigns:", error);
      toast.error("Failed to fetch campaigns");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, campaignName) => {
    setDeleteModal(true);
    setDeleteId(id);
    setDeleteName(campaignName);
  };

  const confirmDelete = async () => {
    try {
      const response = await deleteCampaign(deleteId);
      if (response && !response.error) {
        toast.success("Campaign deleted successfully!");
        fetchCampaigns();
      } else {
        toast.error(response.error || "Failed to delete campaign");
      }
    } catch (error) {
      console.error("Error deleting campaign:", error);
      toast.error("Failed to delete campaign");
    } finally {
      setDeleteModal(false);
      setDeleteId("");
      setDeleteName("");
    }
  };

  const onCloseDeleteModal = () => {
    setDeleteModal(false);
    setDeleteId("");
    setDeleteName("");
  };

  const handlePageChange = (page) => {
    setFilters({ ...filters, page });
  };

  const handleStatusFilter = (status) => {
    setFilters({ ...filters, status, page: 1 });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      ACTIVE: { color: "#027A48", backgroundColor: "#ECFDF3", text: "Active" },
      PAUSED: { color: "#B35309", backgroundColor: "#FFFBEB", text: "Paused" },
      COMPLETED: { color: "#6B7280", backgroundColor: "#F3F4F6", text: "Completed" },
      PENDING_PAYMENT: { color: "#B35309", backgroundColor: "#FFFBEB", text: "Pending Payment" },
      PENDING_ADMIN_APPROVAL: { color: "#B35309", backgroundColor: "#FFFBEB", text: "Pending Approval" },
      REJECTED: { color: "#B42318", backgroundColor: "#FEF3F2", text: "Rejected" },
    };

    const config = statusConfig[status] || { color: "#6B7280", backgroundColor: "#F3F4F6", text: status };
    return (
      <span
        style={{
          color: config.color,
          backgroundColor: config.backgroundColor,
          borderRadius: "16px",
          padding: "4px 12px",
          fontSize: "13px",
          fontWeight: "500",
          display: "inline-block",
          whiteSpace: "nowrap"
        }}
      >
        {config.text}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="content" style={{ maxWidth: "100%", overflowX: "hidden" }}>
      <DeletePopup
        isOpen={deleteModal}
        heading={"Delete Campaign"}
        cb={confirmDelete}
        onClose={onCloseDeleteModal}
        text={`Are you sure you want to delete "${deleteName}"? This action cannot be undone.`}
      />

      {/* Header */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "16px",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <h2 style={{ 
          fontSize: "clamp(18px, 4vw, 20px)", 
          fontWeight: "600", 
          color: "#111827",
          margin: 0 
        }}>
          Campaigns
        </h2>
        {/* <Button
          className="addaccountBtn"
          onClick={() => history.push("/admin/create-campaign")}
          style={{
            padding: "8px 16px",
            fontSize: "14px",
            fontWeight: "500",
            borderRadius: "8px"
          }}
        >
          + Create Campaign
        </Button> */}
      </div>

      {/* Filters */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginBottom: "16px",
        padding: "12px",
        backgroundColor: "white",
        borderRadius: "12px",
        border: "1px solid #E5E7EB",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <div style={{ fontSize: "13px", color: "#6B7280" }}>
          {pagination.totalCampaigns > 0 && (
            <span>{campaigns.length} of {pagination.totalCampaigns}</span>
          )}
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", flex: "0 1 auto" }}>
          <Form.Select
            value={filters.status}
            onChange={(e) => handleStatusFilter(e.target.value)}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #E5E7EB",
              fontSize: "13px",
              minWidth: "140px",
              maxWidth: "100%",
              backgroundColor: "white",
              color: "#374151",
              fontWeight: "500"
            }}
          >
            <option value="">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="PAUSED">Paused</option>
            <option value="COMPLETED">Completed</option>
            <option value="PENDING_PAYMENT">Pending Payment</option>
            <option value="PENDING_ADMIN_APPROVAL">Pending Approval</option>
            <option value="REJECTED">Rejected</option>
          </Form.Select>
          
          <Form.Select
            value={filters.limit}
            onChange={(e) => setFilters({ ...filters, limit: parseInt(e.target.value), page: 1 })}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #E5E7EB",
              fontSize: "13px",
              minWidth: "110px",
              maxWidth: "100%",
              backgroundColor: "white",
              color: "#374151",
              fontWeight: "500"
            }}
          >
            <option value="5">5 per page</option>
            <option value="10">10 per page</option>
            <option value="20">20 per page</option>
            <option value="50">50 per page</option>
          </Form.Select>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div style={{ 
          backgroundColor: "white", 
          borderRadius: "12px", 
          padding: "20px",
          border: "1px solid #E5E7EB"
        }}>
          <Skeleton height={50} count={1} style={{ marginBottom: 15 }} />
          <Skeleton height={40} count={8} style={{ marginBottom: 10 }} />
        </div>
      ) : campaigns.length === 0 ? (
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "60px 20px",
          textAlign: "center",
          border: "1px solid #E5E7EB"
        }}>
          <p style={{ color: "#6B7280", fontSize: "16px", marginBottom: "20px" }}>
            No campaigns found. Create your first campaign!
          </p>
          
        </div>
      ) : (
        <>
          <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
            <table id="customers" style={{ minWidth: "600px" }}>
              <thead>
                <tr>
                  <th style={{ minWidth: "120px" }}>Campaign Name</th>
                  <th style={{ minWidth: "100px" }}>Status</th>
                  <th style={{ minWidth: "90px" }}>Format</th>
                  <th style={{ minWidth: "100px" }}>Budget</th>
                  <th style={{ minWidth: "70px" }}>Clicks</th>
                  <th style={{ minWidth: "90px" }}>Impressions</th>
                  <th style={{ minWidth: "100px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td>
                      <div style={{ 
                        fontWeight: "600", 
                        color: "#111827", 
                        fontSize: "14px",
                        maxWidth: "150px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                      }}>
                        {campaign.campaignName || "Unnamed Campaign"}
                      </div>
                    </td>
                    <td>{getStatusBadge(campaign.status)}</td>
                    <td>
                      <span style={{ 
                        color: "#374151", 
                        fontSize: "14px",
                        textTransform: "capitalize" 
                      }}>
                        {campaign.adFormat?.replace(/_/g, " ") || "-"}
                      </span>
                    </td>
                    <td>
                      <div>
                        <div style={{ fontWeight: "600", color: "#111827", fontSize: "14px" }}>
                          SAR {campaign.budget?.totalBudget?.toLocaleString() || "0"}
                        </div>
                        <div style={{ color: "#6B7280", fontSize: "12px", marginTop: "2px" }}>
                          {campaign.budget?.type?.replace(/_/g, " ") || ""}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style={{ color: "#374151", fontSize: "14px", fontWeight: "500" }}>
                        {campaign.performance?.clicks?.toLocaleString() || "0"}
                      </span>
                    </td>
                    <td>
                      <span style={{ color: "#374151", fontSize: "14px", fontWeight: "500" }}>
                        {campaign.performance?.impressions?.toLocaleString() || "0"}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <span
                          style={{ 
                            cursor: "pointer",
                            padding: "6px",
                            borderRadius: "6px",
                            display: "inline-flex",
                            transition: "all 0.2s ease"
                          }}
                          onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#F3F4F6"}
                          onMouseOut={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                          onClick={() => history.push(`/admin/campaign-view/${campaign.id}`)}
                          title="View Details"
                        >
                          <Detailicon />
                        </span>
                        <span
                          style={{ 
                            cursor: "pointer",
                            padding: "6px",
                            borderRadius: "6px",
                            display: "inline-flex",
                            transition: "all 0.2s ease"
                          }}
                          onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#F3F4F6"}
                          onMouseOut={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                          onClick={() => history.push(`/admin/campaign-edit/${campaign.id}`)}
                          title="Edit Campaign"
                        >
                          <EditIcon />
                        </span>
                        <span
                          style={{ 
                            cursor: "pointer",
                            padding: "6px",
                            borderRadius: "6px",
                            display: "inline-flex",
                            transition: "all 0.2s ease"
                          }}
                          onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#FEE2E2"}
                          onMouseOut={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                          onClick={() => handleDelete(campaign.id, campaign.campaignName)}
                          title="Delete Campaign"
                        >
                          <DeleteIcon />
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div style={{ 
              marginTop: "24px", 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              padding: "16px",
              backgroundColor: "white",
              borderRadius: "12px",
              border: "1px solid #E5E7EB",
              flexWrap: "wrap",
              gap: "12px"
            }}>
              <div style={{ fontSize: "14px", color: "#6B7280", fontWeight: "500" }}>
                Page {pagination.currentPage} of {pagination.totalPages}
              </div>
              <div className="pagination-container" style={{ 
                display: "flex", 
                flexWrap: "wrap", 
                gap: "4px",
                justifyContent: "center"
              }}>
                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={pagination.currentPage === 1}
                  style={{
                    opacity: pagination.currentPage === 1 ? 0.5 : 1,
                    cursor: pagination.currentPage === 1 ? "not-allowed" : "pointer",
                    fontSize: "clamp(12px, 2vw, 14px)",
                    padding: "8px 12px"
                  }}
                >
                  ← Previous
                </button>
                
                {[...Array(pagination.totalPages)].map((_, index) => {
                  const page = index + 1;
                  if (
                    page === 1 ||
                    page === pagination.totalPages ||
                    (page >= pagination.currentPage - 1 && page <= pagination.currentPage + 1)
                  ) {
                    return (
                      <button
                        key={page}
                        className={`pagination-btn ${page === pagination.currentPage ? "active" : ""}`}
                        onClick={() => handlePageChange(page)}
                        style={{
                          fontSize: "clamp(12px, 2vw, 14px)",
                          padding: "8px 12px"
                        }}
                      >
                        {page}
                      </button>
                    );
                  } else if (page === pagination.currentPage - 2 || page === pagination.currentPage + 2) {
                    return <span key={page} style={{ padding: "0 4px", color: "#9CA3AF" }}>...</span>;
                  }
                  return null;
                })}

                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={pagination.currentPage === pagination.totalPages}
                  style={{
                    opacity: pagination.currentPage === pagination.totalPages ? 0.5 : 1,
                    cursor: pagination.currentPage === pagination.totalPages ? "not-allowed" : "pointer",
                    fontSize: "clamp(12px, 2vw, 14px)",
                    padding: "8px 12px"
                  }}
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default CampaignList;
