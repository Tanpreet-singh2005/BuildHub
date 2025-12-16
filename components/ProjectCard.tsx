type Props = {
  title: string;
  skills: string;
  duration: string;
};

export default function ProjectCard({ title, skills, duration }: Props) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow">
      <h2 className="font-semibold text-lg">{title}</h2>
      <p className="text-sm text-gray-600">Skills: {skills}</p>
      <p className="text-sm text-gray-600">Duration: {duration}</p>
      <button className="mt-3 text-blue-600 font-medium">
        View Project →
      </button>
    </div>
  );
}
