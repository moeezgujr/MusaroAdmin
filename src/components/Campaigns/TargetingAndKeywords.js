import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function TargetingAndKeywords({ onDataChange, formData = {} }) {
  // ✅ Initialize with formData if provided (for edit mode)
  const [keywords, setKeywords] = useState(formData.keywords || []);
  const [cities, setCities] = useState(formData.cities || []);
  const [ages, setAges] = useState(formData.ages || []);
  const [gender, setGender] = useState(formData.gender || "ALL");
  const [interests, setInterests] = useState(formData.interests || []);
  const [country] = useState(formData.country || "Saudi Arabia"); // ✅ fixed country (not editable)

  // ✅ Update state when formData changes (for edit mode)
  useEffect(() => {
    if (formData.keywords) setKeywords(formData.keywords);
    if (formData.cities) setCities(formData.cities);
    if (formData.ages) setAges(formData.ages);
    if (formData.gender) setGender(formData.gender);
    if (formData.interests) setInterests(formData.interests);
  }, [formData]);

  const inputStyle = {
    backgroundColor: "#fff",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    color: "#333",
    boxShadow: "none",
    fontSize: "12px",
  };

  const selectStyle = {
    ...inputStyle,
    padding: "0.6rem 0.75rem",
    fontSize: "12px",
  };

  const badgeStyle = {
    backgroundColor: "#F1F5F9",
    color: "#475569",
    border: "1px solid #E2E8F0",
    borderRadius: "50px",
    padding: "4px 10px",
    fontSize: "12px",
    fontWeight: 500,
    cursor: "pointer",
  };

  // 🔹 Send data to parent whenever anything changes
  useEffect(() => {
    if (onDataChange) {
      onDataChange({ keywords, cities, ages, gender, interests, country });
    }
  }, [keywords, cities, ages, gender, interests, country]);

  // 🔹 Add keyword on Enter
  const handleKeywordAdd = (e) => {
    if (e.key === "Enter" && e.target.value.trim() && keywords.length < 10) {
      setKeywords([...keywords, e.target.value.trim()]);
      e.target.value = "";
    }
  };

  // 🔹 Remove any item
  const removeItem = (item, type) => {
    if (type === "keyword") setKeywords(keywords.filter((k) => k !== item));
    if (type === "city") setCities(cities.filter((c) => c !== item));
    if (type === "age") setAges(ages.filter((a) => a !== item));
    if (type === "interest") setInterests(interests.filter((i) => i !== item));
  };

  // 🔹 Add dropdown items
  const addCity = (e) => {
    const val = e.target.value;
    if (val && !cities.includes(val)) setCities([...cities, val]);
    e.target.value = "";
  };

  const addAge = (e) => {
    const val = e.target.value;
    if (val && !ages.includes(val)) setAges([...ages, val]);
    e.target.value = "";
  };

  const addInterest = (e) => {
    const val = e.target.value;
    if (val && !interests.includes(val)) setInterests([...interests, val]);
    e.target.value = "";
  };

  return (
    <div className="font-open container-fluid px-0">
      {/* === Search Keywords === */}
      <div className="card rounded-4 shadow-sm border-0 mb-4">
        <div className="card-body p-4">
          <h6 className="fw-semibold mb-2" style={{ color: "#1E293B", fontSize: "14px" }}>
            Add relevant keywords users may search for
          </h6>
          <small className="text-muted" style={{ fontSize: "12px" }}>
            Type a keyword and press Enter (max 10)
          </small>

          <input
            className="form-control mt-2 mb-3"
            style={inputStyle}
            placeholder="Type keyword and press Enter"
            onKeyDown={handleKeywordAdd}
          />

          <div className="d-flex flex-wrap gap-2">
            {keywords.map((kw, i) => (
              <span key={i} style={badgeStyle} onClick={() => removeItem(kw, "keyword")}>
                {kw} ✕
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* === Location === */}
      <div className="card rounded-4 shadow-sm border-0 mb-4">
        <div className="card-body p-4">
          <h6 className="fw-semibold mb-2" style={{ color: "#1E293B", fontSize: "14px" }}>
            Where do you want to target your ad?
          </h6>

          <small className="text-muted" style={{ fontSize: "12px" }}>
            Country (cannot be changed)
          </small>

          <div className="position-relative mt-2 mb-3">
            <FaMapMarkerAlt
              className="text-secondary position-absolute"
              style={{
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                pointerEvents: "none",
              }}
            />
            <input
              type="text"
              className="form-control ps-5"
              style={inputStyle}
              value={country}
              readOnly // ✅ fixed (not editable)
            />
          </div>

          <small className="text-muted" style={{ fontSize: "12px" }}>
            Select city
          </small>
          <select className="form-select mt-2 mb-2" style={selectStyle} onChange={addCity}>
            <option value="">Add city</option>
            <option>Riyadh</option>
            <option>Jeddah</option>
            <option>Dammam</option>
            <option>Mecca</option>
            <option>Taif</option>
          </select>

          <div className="d-flex flex-wrap gap-2">
            {cities.map((city, i) => (
              <span key={i} style={badgeStyle} onClick={() => removeItem(city, "city")}>
                {city} ✕
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* === Audience Targeting === */}
      <div className="card rounded-4 shadow-sm border-0">
        <div className="card-body p-4">
          <h6 className="fw-semibold mb-3" style={{ color: "#1E293B", fontSize: "14px" }}>
            Audience Targeting
          </h6>

          <div className="row g-3">
            {/* Age */}
            <div className="col-md-6">
              <small className="fw-semibold" style={{ fontSize: "12px" }}>
                Age
              </small>
              <select className="form-select mt-1 mb-2" style={selectStyle} onChange={addAge}>
                <option value="">Select age range</option>
                <option>18-24</option>
                <option>25-30</option>
                <option>31-40</option>
                <option>41-60</option>
              </select>

              <div className="d-flex flex-wrap gap-2">
                {ages.map((age, i) => (
                  <span key={i} style={badgeStyle} onClick={() => removeItem(age, "age")}>
                    {age} ✕
                  </span>
                ))}
              </div>
            </div>

            {/* Gender */}
            <div className="col-md-6">
              <small className="fw-semibold" style={{ fontSize: "12px" }}>
                Gender
              </small>
              <select
                className="form-select mt-1 mb-2"
                style={selectStyle}
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="ALL">All</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
              </select>
            </div>
          </div>

          {/* Interests */}
          <small className="fw-semibold mt-3 d-block" style={{ fontSize: "12px" }}>
            Interests
          </small>
          <select className="form-select mt-1 mb-2" style={selectStyle} onChange={addInterest}>
            <option value="">Select interest</option>
            <option>Beauty</option>
            <option>Shopping</option>
            <option>Electronics</option>
            <option>Sports</option>
            <option>Health</option>
          </select>

          <div className="d-flex flex-wrap gap-2">
            {interests.map((x, i) => (
              <span key={i} style={badgeStyle} onClick={() => removeItem(x, "interest")}>
                {x} ✕
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
