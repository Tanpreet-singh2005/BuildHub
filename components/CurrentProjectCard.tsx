type Props = {
  title: string;
  role: string;
  progress: string;
};

export default function CurrentProjectCard({ title, role, progress }: Props) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-gray-600">Role: {role}</p>
      <p className="text-sm text-blue-600">Progress: {progress}</p>
    </div>
  );
}
