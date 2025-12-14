import React, { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";
import { Upload, X } from "lucide-react";
import { uploadCampaignMedia } from "../../Apis/Campaign";

const AdContent = ({ onDataChange, formData = {} }) => {
  const [adGroupName, setAdGroupName] = useState(formData.adGroupName || "");
  const [headlines, setHeadlines] = useState(formData.headlines || []);
  const [headlineInput, setHeadlineInput] = useState("");
  const [description, setDescription] = useState(formData.description || "");
  const [ctaText, setCtaText] = useState(formData.ctaText || "");
  const [linkOption, setLinkOption] = useState(formData.linkOption || "URL");
  const [linkValue, setLinkValue] = useState(formData.linkValue || "");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [existingMediaUrls, setExistingMediaUrls] = useState(formData.mediaUrls || []);
  const [uploadingFiles, setUploadingFiles] = useState(new Set());

  // ✅ Update state when formData changes (for edit mode) - Only on initial load or explicit prop change
  useEffect(() => {
    // Only update if formData actually contains data (edit mode)
    if (Object.keys(formData).length > 0) {
      if (formData.adGroupName) setAdGroupName(formData.adGroupName);
      if (formData.headlines) setHeadlines(formData.headlines);
      if (formData.description) setDescription(formData.description);
      if (formData.ctaText) setCtaText(formData.ctaText);
      if (formData.linkOption) setLinkOption(formData.linkOption);
      if (formData.linkValue) setLinkValue(formData.linkValue);
      if (formData.mediaUrls) setExistingMediaUrls(formData.mediaUrls);
    }
  }, []); // Only run once on mount

  // Update parent whenever any value changes
  useEffect(() => {
    onDataChange &&
      onDataChange({
        adGroupName,
        headlines,
        description,
        ctaText,
        linkOption,
        linkValue,
        mediaUrls: existingMediaUrls,
      });
  }, [adGroupName, headlines, description, ctaText, linkOption, linkValue, existingMediaUrls]);

  // Handle file upload
  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setSelectedFiles((prev) => [...prev, ...newFiles]);
    
    // Upload each file to the API
    newFiles.forEach((file) => {
      uploadFileToAPI(file);
    });
  };

  // Upload file to API
  const uploadFileToAPI = async (file) => {
    const fileId = file.name + Date.now(); // Unique identifier for tracking
    setUploadingFiles((prev) => new Set(prev).add(fileId));

    try {
      const response = await uploadCampaignMedia(file);

      if (response && response.data && response.data.url) {
        const uploadedUrl = response.data.url;
        setExistingMediaUrls((prev) => [...prev, uploadedUrl]);
      } else if (response?.error) {
        console.error("File upload error:", response.error);
        alert(response.error || "Failed to upload file. Please try again.");
      }
    } catch (error) {
      console.error("File upload failed:", error);
      alert("Failed to upload file. Please try again.");
    } finally {
      setUploadingFiles((prev) => {
        const updated = new Set(prev);
        updated.delete(fileId);
        return updated;
      });
    }
  };

  const removeFile = (index) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    // Also remove from existingMediaUrls
    setExistingMediaUrls((prev) => prev.filter((_, i) => i !== index));
  };

  // Handle adding headline
  const addHeadline = () => {
    if (headlineInput.trim()) {
      setHeadlines((prev) => [...prev, headlineInput.trim()]);
      setHeadlineInput("");
    }
  };

  return (
    <div className="container-fluid py-4" style={{ background: "#F3F7FC" }}>
      <div className="row g-4">
        {/* Left Section */}
        <div className="col-lg-6 col-md-12">
          <div className="bg-white p-4 rounded-4 shadow-sm h-100">
            <h6 className="fw-semibold mb-3">
              It’s time to write the content that will go into your ad
            </h6>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Ad Group Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Type Ad Group Name"
                className="rounded-3"
                value={adGroupName}
                onChange={(e) => setAdGroupName(e.target.value)}
              />
            </Form.Group>

            {/* Headline */}
            <h6 className="fw-semibold mt-4 mb-2">Overlay content</h6>
            <Form.Group className="mb-3">
              <Form.Label>Headline</Form.Label>
              <div className="d-flex gap-2 mb-2">
                <Form.Control
                  type="text"
                  placeholder="Headline"
                  className="rounded-3"
                  value={headlineInput}
                  onChange={(e) => setHeadlineInput(e.target.value)}
                />
                <Button
                  className="fw-semibold text-dark"
                  style={{
                    borderColor: "#CBA640",
                    color: "#333",
                    borderWidth: "1.5px",
                    borderStyle: "solid",
                    background: "transparent",
                  }}
                  onClick={addHeadline}
                >
                  Add
                </Button>
              </div>

              {/* Show added headlines */}
              {headlines.length > 0 && (
                <ul className="list-unstyled mt-2">
                  {headlines.map((h, i) => (
                    <li key={i} className="d-flex justify-content-between align-items-center mb-1">
                      <span>{h}</span>
            <Button
  className="fw-semibold text-dark"
  style={{
    borderColor: "#CBA640",
    color: "#333",
    borderWidth: "1.5px",
    borderStyle: "solid",
    background: "transparent",
    padding: "0.25rem 0.5rem",
    fontSize: "0.85rem",
    borderRadius: "0.5rem",
  }}
  onClick={() => setHeadlines((prev) => prev.filter((_, idx) => idx !== i))}
>
  Remove
</Button>

                    </li>
                  ))}
                </ul>
              )}
            </Form.Group>

            {/* Description */}
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Description"
                className="rounded-3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>

            {/* CTA */}
            <Form.Group className="mb-4">
              <Form.Label>CTA Button Text</Form.Label>
              <Form.Control
                type="text"
                placeholder="CTA Button Text"
                className="rounded-3"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
              />
            </Form.Group>

            {/* Click Behavior */}
            <div className="border-top pt-3">
              <h6 className="fw-semibold mb-3">
                What will happen when people click on your ad?
              </h6>
              <div className="d-flex flex-column gap-2">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="clickAction"
                    checked={linkOption === "URL"}
                    onChange={() => setLinkOption("URL")}
                    className="custom-radio"
                  />
                  <span>Go to my page URL</span>
                </label>
                {linkOption === "URL" && (
                  <Form.Control
                    type="text"
                    placeholder="Enter page URL"
                    className="mt-2 rounded-3"
                    value={linkValue}
                    onChange={(e) => setLinkValue(e.target.value)}
                  />
                )}

                <label className="radio-label">
                  <input
                    type="radio"
                    name="clickAction"
                    checked={linkOption === "PRODUCT"}
                    onChange={() => setLinkOption("PRODUCT")}
                    className="custom-radio"
                  />
                  <span>Go to product purchase link</span>
                </label>

                <label className="radio-label">
                  <input
                    type="radio"
                    name="clickAction"
                    checked={linkOption === "WHATSAPP"}
                    onChange={() => setLinkOption("WHATSAPP")}
                    className="custom-radio"
                  />
                  <span>WhatsApp contact</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="col-lg-6 col-md-12">
          <div
            className="bg-white p-4 rounded-4 shadow-sm text-center"
            style={{
              border: "1px dashed #E2E8F0",
              width: "100%",
            }}
          >
            <Upload size={36} color="#C6C6C6" />
            <p className="fw-semibold mt-3 mb-1">Add files to upload</p>
            <Form.Label
              htmlFor="uploadFile"
              className="btn fw-semibold px-4 mt-2"
              style={{
                borderColor: "#CBA640",
                color: "#333",
                borderWidth: "1.5px",
                borderStyle: "solid",
              }}
            >
              Browse Files
            </Form.Label>
            <Form.Control
              type="file"
              id="uploadFile"
              accept="image/png, image/jpeg"
              multiple
              className="d-none"
              onChange={handleFileChange}
            />
            <small className="text-muted mt-2 d-block">
              PNG, JPG, JPEG are all supported formats
            </small>
          </div>

          {/* File List */}
          {selectedFiles.length > 0 && (
            <div className="mt-3 p-3 bg-white rounded-4 shadow-sm">
              <h6 className="fw-semibold mb-3">Uploaded Files</h6>
              <ul className="list-unstyled mb-0">
                {selectedFiles.map((file, index) => {
                  const fileId = file.name + Date.now();
                  const isUploading = uploadingFiles.has(fileId);
                  return (
                    <li
                      key={index}
                      className="d-flex align-items-center justify-content-between mb-2 border rounded-3 px-3 py-2"
                    >
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={URL.createObjectURL(file)}
                          alt="Preview"
                          style={{
                            width: "40px",
                            height: "40px",
                            objectFit: "cover",
                            borderRadius: "6px",
                          }}
                        />
                        <div>
                          <span className="fw-semibold d-block">{file.name}</span>
                          {isUploading && (
                            <small className="text-muted">Uploading...</small>
                          )}
                        </div>
                      </div>
                      <button
                        className="btn btn-sm text-danger border-0"
                        onClick={() => removeFile(index)}
                        disabled={isUploading}
                      >
                        <X size={18} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Uploaded URLs Display */}
          {existingMediaUrls.length > 0 && (
            <div className="mt-3 p-3 bg-white rounded-4 shadow-sm">
              <h6 className="fw-semibold mb-3">Uploaded Media URLs</h6>
              <ul className="list-unstyled mb-0">
                {existingMediaUrls.map((url, index) => (
                  <li key={index} className="d-flex align-items-center justify-content-between mb-2 border rounded-3 px-3 py-2">
                    <div className="flex-grow-1">
                      <small className="text-muted d-block" style={{ wordBreak: "break-all" }}>
                        {url}
                      </small>
                    </div>
                    <button
                      className="btn btn-sm text-danger border-0 ms-2"
                      onClick={() => setExistingMediaUrls((prev) => prev.filter((_, i) => i !== index))}
                    >
                      <X size={18} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdContent;
