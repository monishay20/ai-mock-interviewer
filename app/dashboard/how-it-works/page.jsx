export default function HowItWorks(){
  return(
    <div className="text-white">
      <h1 className="text-3xl font-bold">How It Works</h1>
      <p className="text-gray-300">Simple 3 step process</p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl">
          <h2 className="text-xl font-bold">Step 1</h2>
          <p className="text-gray-300 mt-2">
            Enter your job role, experience and skills
          </p>
        </div>

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl">
          <h2 className="text-xl font-bold">Step 2</h2>
          <p className="text-gray-300 mt-2">
            AI generates interview questions dynamically
          </p>
        </div>

        <div className="backdrop-blur-lg bg-white/10 border border-white/20 p-6 rounded-2xl">
          <h2 className="text-xl font-bold">Step 3</h2>
          <p className="text-gray-300 mt-2">
            Answer questions → Get AI Feedback instantly
          </p>
        </div>

      </div>
    </div>
  );
}
