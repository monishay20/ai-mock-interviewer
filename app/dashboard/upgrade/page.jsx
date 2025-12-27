export default function Upgrade(){
  return(
    <div className="text-white">
      <h1 className="text-3xl font-bold">Upgrade to Pro</h1>
      <p className="text-gray-300">Unlock powerful interview features</p>

      <div className="grid md:grid-cols-2 gap-8 mt-10">
        
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl">
          <h2 className="text-2xl font-bold">Free Plan</h2>
          <ul className="mt-4 space-y-2 text-gray-200">
            <li>• 3 Mock Interviews</li>
            <li>• Basic Questions</li>
            <li>• Basic Feedback</li>
          </ul>
        </div>

        <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/40 to-pink-500/40 border border-white/20 p-6 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold">Pro Plan</h2>
          <ul className="mt-4 space-y-2 text-gray-100">
            <li>• Unlimited Interviews</li>
            <li>• AI Detailed Feedback</li>
            <li>• Resume Analysis</li>
            <li>• Performance Analytics</li>
          </ul>

          <button className="mt-6 w-full bg-white text-black font-bold py-3 rounded-xl">
            Upgrade Now
          </button>
        </div>

      </div>
    </div>
  );
}

