import React from "react";

export default function CredentialCard({ name, authority, detail }) {
  return (
    <div>
      <h3 style={{ 
        color: "var(--deep-navy)", 
        marginBottom: "0.5rem", 
        fontSize: "1.2rem" 
      }}>
        {name}
      </h3>
      
      <p style={{ 
        color: "var(--clear-sky)", 
        fontWeight: "600", 
        marginBottom: "0.8rem", 
        fontSize: "0.9rem",
        textTransform: "uppercase",
        letterSpacing: "0.5px"
      }}>
        {authority}
      </p>
      
      <p style={{ 
        color: "#555", 
        lineHeight: "1.6", 
        fontSize: "0.95rem" 
      }}>
        {detail}
      </p>
    </div>
  );
}