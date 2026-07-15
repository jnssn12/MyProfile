import logo from './logo.svg';
import './App.css';

function App() {

const skills = [
  "Game Development",
  "Data visualization",
  "Cybersecurity",
  "Customer service",
  "User experience"

];

const projects = [
  {
    title: "Valorant",
    desc: "A free-to-play, 5v5 tactical first-person shooter (FPS) developed by Riot Games. Combining precise gunplay with character-specific abilities, two teams alternate attacking and defending to secure 13 rounds first. Attackers try to plant a device called the Spike, while defenders attempt to stop or disarm it."
  },
  {
    title: "Counter Strike 2",
    desc: "a free-to-play, tactical first-person shooter developed by Valve. Serving as the sequel to CS:GO, it features 5v5 objective-based gameplay where teams of Terrorists and Counter-Terrorists compete in scenarios like bomb defusal and hostage rescue. "
  }

]

return(
  <div className="portfolio">
    <div className= "container">

    <header className="header">
      <img src="https://www.sgn.org/image/oldStories/265433?width=850" alt="Profile" className="profile-img"/>
      <h1>My Portfolio</h1>
      <p>
        <strong>Name:</strong> Janssen Bauca
        <br></br>
        <strong>Birthday:</strong> December 21, 2004
        <br></br>
        <strong>Age:</strong> 21
        <br></br>
        <strong>Birthplace:</strong> Quezon City
        <br></br>
        <strong>Email:</strong> baucaja@students.nu-moa.edu.ph
        <br></br>
        <br></br>
      </p>
    </header>

    <section className="section">
      <h2>Skills</h2>
      <div className="skills list">
        {skills.map((skill, index) => (
          <span key={index} className="skill-badge">{skill}</span>
        ))}
      </div>
    </section>

    <section className="section">
      <h2>Featured Projects</h2>
      <div className="projects=grid">
        {projects.map((projects, index) => (
          <div key={index} className="project-card">
            <h3>{projects.title}</h3>
            <p>{projects.desc}</p>
            </div>
        ))}

      </div>
    </section>

    </div>
  </div>
)

}

export default App;
