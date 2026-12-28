const ATSScore = ({ score }:{score : number}) => {
    const safeScore = Math.min(100, Math.max(0, Number(score) || 0));
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-32 h-32 rounded-full flex items-center justify-center"
        style={{
          background: `conic-gradient(#16a34a ${safeScore}%, #e5e7eb ${safeScore}%)`,
        }}
      >
        <div className="w-24 h-24 rounded-full bg-white flex justify-center items-center">
          <span className="text-2xl font-bold text-green-700">{safeScore}%</span>
        </div>
      </div>

      <p className="font-semibold text-gray-700 text-sm">ATS Compatibility Score</p>
    </div>
  );
};

export default ATSScore;
