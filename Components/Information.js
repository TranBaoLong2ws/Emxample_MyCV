// src/Components/Header.js
import React from "react";



export default function Information({ profile }) {
    return (
        <header className="header">
            <h1>{profile.name}</h1>
            <h3>{profile.title}</h3>
        </header>
    );
}

