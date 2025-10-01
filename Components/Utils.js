import React from "react";

export default function Utils({ title, children }) {
    return (
        <section className="section">
            <h2>{title}</h2>
            <div className="section-content">
                {children}
            </div>
        </section>
    );
}
