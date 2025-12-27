import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return(
   <section className="relative min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
  {/* Background Image / Elements */}
  <div className="absolute inset-0">
    <img
      src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1950&q=80"
      alt="background"
      className="w-full h-full object-cover opacity-40"
    />
    {/* Optional: Add extra decorative components here */}
    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 flex align justify-center pt-5">
    </div>
  </div>

  {/* Sign-In Card */}
  <div className="relative z-10 bg-white/20 dark:bg-gray-800/30 backdrop-blur-md rounded-2xl shadow-xl w-full max-w-md p-6 py-10">
    {/* Card Header (Optional Logo / Title) */}
    <div className="text-center mb-6 text-2xl font-bold text-pink-950/70">
         <h1> Welcome to AI Interview Mocker </h1>
    </div>

    {/* Form Section */}
    <div>
      <SignIn />
    </div>
  </div>
</section>


  )
}