import styles from "./ProjectsHome.module.css";

export default function ProjectsHome() {
  const projects = [
    {
      name: "Of Red and White",
      description: "A project about the contrast of red and white.",
    },
    {
      name: "Tui Much Drama",
      description: "A project about the drama of Tui.",
    },
    {
      name: "Beyond Jade and Aether",
      description: "A project about the boundaries of jade and aether.",
    },
    {
      name: "After Embers",
      description: "A project about the aftermath of embers.",
    },
    {
      name: "A Night to Remember",
      description: "A project about a memorable night.",
    },
  ];

  return (
    <>
      <h1 className={styles.title}>Projects</h1>
      {projects.map((project, index) => (
        <div key={index}>
          <h2 className={styles.projectTitle}>{project.name}</h2>
          <p className={styles.projectDescription}>{project.description}</p>
        </div>
      ))}
    </>
  );
}
