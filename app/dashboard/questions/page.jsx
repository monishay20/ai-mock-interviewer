export default function QuestionsPage(){
  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold">Interview Questions</h1>
      <p className="text-gray-300">
        Explore AI generated interview questions across multiple domains
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl">
          <h2 className="text-xl font-bold">HR Questions</h2>
          <p className="text-gray-300 text-sm">Attitude & Behavior</p>
          <ul className="mt-3 text-gray-200 text-sm space-y-1">
            <li>• Tell me about yourself</li>
            <li>• Strengths & Weaknesses</li>
            <li>• Why should we hire you?</li>
          </ul>
        </div>

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl">
          <h2 className="text-xl font-bold">Technical Questions</h2>
          <p className="text-gray-300 text-sm">Role Based</p>
          <ul className="mt-3 text-gray-200 text-sm space-y-1">
            <li>• Explain REST API</li>
            <li>• What is React State?</li>
            <li>• What is DB Normalization?</li>
          </ul>
        </div>

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl">
          <h2 className="text-xl font-bold">Behavioral</h2>
          <p className="text-gray-300 text-sm">Real Life Scenarios</p>
          <ul className="mt-3 text-gray-200 text-sm space-y-1">
            <li>• Handle work pressure</li>
            <li>• Team conflict scenario</li>
            <li>• Leadership example</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

