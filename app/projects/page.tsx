import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Active Projects</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ProjectCard
          title="AI Study Planner"
          skills="Python, ML"
          duration="3 Weeks"
        />
        <ProjectCard
          title="Campus Game Jam"
          skills="Unity, Design"
          duration="2 Weeks"
        />
        <ProjectCard
          title="Blockchain Attendance"
          skills="Solidity, Web3"
          duration="1 Month"
        />
      </div>
    </div>
  );
}
