import React from 'react';

const Skills = () => {
  const skillsData = [
    { name: 'HTML/CSS', icon: '🌐', count: 95 },
    { name: 'JavaScript', icon: '⚡', count: 90 },
    { name: 'React', icon: '⚛️', count: 85 },
    { name: 'Python', icon: '🐍', count: 80 }
  ];

  return (
    <section id="skills" className="skills">
      <h2 className="skills-title">Technical Expertise</h2>
      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
            <div className="counter">{skill.count}%</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
