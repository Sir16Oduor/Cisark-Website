import React from "react";

export default function PersonCard({ name, title, bio }) {
  return (
    <div>
      <h3 style={{ 
        color: "var(--deep-navy)", 
        marginBottom: "0.5rem", 
        fontSize: "1.4rem" 
      }}>
        {name}
      </h3>
      
      <p style={{ 
        color: "var(--clear-sky)", 
        fontWeight: "700", 
        marginBottom: "1rem", 
        fontSize: "0.9rem",
        textTransform: "uppercase",
        letterSpacing: "1px"
      }}>
        {title}
      </p>
      
      <p style={{ 
        color: "#555", 
        lineHeight: "1.7", 
        fontSize: "0.95rem" 
      }}>
        {bio}
      </p>
    </div>
  );
}