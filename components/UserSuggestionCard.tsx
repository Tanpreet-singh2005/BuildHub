type Props = {
  name: string;
  skill: string;
};

export default function UserSuggestionCard({ name, skill }: Props) {
  return (
    <div className="flex justify-between items-center bg-white p-3 rounded shadow">
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-sm text-gray-600">{skill}</p>
      </div>
      <button className="text-blue-600 text-sm font-medium">
        Connect
      </button>
    </div>
  );
}
