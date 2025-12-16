type Props = {
  content: string;
  date: string;
};

export default function PostCard({ content, date }: Props) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-gray-800">{content}</p>
      <p className="text-xs text-gray-500 mt-2">{date}</p>
    </div>
  );
}
