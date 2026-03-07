import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import "../App.css";

function Documents() {
  const storedRole = localStorage.getItem("userRole");
  const user = JSON.parse(localStorage.getItem("user"));
  const userRole = storedRole || user?.role || "TEAM_MEMBER";

  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);

  // Fetch documents
  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    const res = await axios.get("http://localhost:5000/api/documents");
    setDocs(res.data);
  };

  // Upload file
  const handleUpload = async () => {
    if (!file) return alert("Select a file");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("author", user?.name);

    await axios.post("http://localhost:5000/api/documents/upload", formData);

    setFile(null);
    fetchDocuments();
  };

  return (
    <div className="mgmt-container">
      <Sidebar role={userRole} />

      <div className="mgmt-main-content">
        <h2>Document Repository</h2>

        {/* Upload */}
        <div className="upload-zone">
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <button onClick={handleUpload}>Upload</button>
        </div>

        {/* Documents Table */}
        <div className="mgmt-card">
          <table className="mgmt-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Size</th>
                <th>Version</th>
                <th>Download</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((doc) => (
                <tr key={doc._id}>
                  <td>
                    {doc.name}
                    <div style={{ fontSize: "12px" }}>
                      Uploaded by {doc.author}
                    </div>
                  </td>
                  <td>{doc.size}</td>
                  <td>{doc.version}</td>
                  <td>
                    <a
                      href={`http://localhost:5000${doc.fileUrl}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Download
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Documents;
