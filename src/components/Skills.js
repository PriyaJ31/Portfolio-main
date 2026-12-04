import { skillGroups } from "../assets/texts/skill";
import '../styles/Skills.css';

export const Skills = () => {
  return (
    <section className="skill" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx">
              <h2>Skills</h2>
              <p>I enjoy working across both frontend and backend, with a love for clean, scalable designs and efficient systems.</p>
              <div className="skill-grid">
                {skillGroups.map((group) => (
                  <div key={group.category} className="skill-group">
                    <h5>{group.category}</h5>
                    <ul>
                      {group.skills.map((skill) => (
                        <li key={skill.name} className="skill-chip">
                          {skill.img && <img src={skill.img} alt="" />}
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
