import React from "react";

const stacks = [
  "React",
  "Next.js",
  "Ruby on Rails",
  "Node.js",
  "NestJS",
  "Go",
  "Python",
  "Java",
  "PostgreSQL",
  "AI integration",
  "data and AI engineering",
];

const SkillsCircle = ({ subBG }) => {
  return (
    <section className={`stack-tags section-padding ${subBG ? "sub-bg" : ""}`}>
      <div className="container">
        <div className="sec-head custom-font text-center">
          <h6>Stack</h6>
        </div>
        <ul className="stack-tag-list">
          {stacks.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SkillsCircle;
