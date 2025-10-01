// src/Components/MainContent.js
import React from "react";

export default function MainContent({ profile }) {
    return (
        <main className="main">
            <section>
                <h2>Mục tiêu nghề nghiệp</h2>
                <p>{profile.objective}</p>
            </section>

            <section>
                <h2>Học vấn</h2>
                {profile.education.map((ed, i) => (
                    <div key={i}>
                        <strong>{ed.school}</strong> ({ed.time})
                        <p>{ed.major} - {ed.degree}</p>
                    </div>
                ))}
            </section>

            <section>
                <h2>Kinh nghiệm làm việc</h2>
                {profile.experiences.map((exp, i) => (
                    <div key={i}>
                        <strong>{exp.company}</strong> - {exp.role} ({exp.time})
                        <ul>
                            {exp.tasks.map((t, idx) => <li key={idx}>{t}</li>)}
                        </ul>
                    </div>
                ))}
            </section>

            <section>
                <h2>Giải thưởng</h2>
                <ul>
                    {profile.awards.map((a, i) => <li key={i}>{a}</li>)}
                </ul>
            </section>
        </main>
    );
}
