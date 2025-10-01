// src/Components/Sidebar.js
import React from "react";

export default function Sidebar({ profile }) {
    return (
        <aside className="sidebar">
            <div className="avatar"></div>
            <p><strong>Ngày sinh:</strong> {profile.birthday}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Điện thoại:</strong> {profile.phone}</p>
            <p><strong>Địa chỉ:</strong> {profile.address}</p>

            <h3>Kỹ năng</h3>
            <ul>
                {profile.skills.map((s, i) => <li key={i}>{s}</li>)}
            </ul>

            <h3>Sở thích</h3>
            <ul>
                {profile.hobbies.map((h, i) => <li key={i}>{h}</li>)}
            </ul>

            <h3>Chứng chỉ</h3>
            <ul>
                {profile.certificates.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
        </aside>
    );
}
