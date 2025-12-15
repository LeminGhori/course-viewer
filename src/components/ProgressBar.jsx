export default function ProgressBar({ completed, total }) {
  const percent = Math.round((completed / total) * 100);
  return (
    <div className="mt-2">
      <div className="h-2 bg-gray-200 rounded">
        <div
          className="h-2 bg-green-500 rounded"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs mt-1">{percent}% completed</p>
    </div>
  );
}
