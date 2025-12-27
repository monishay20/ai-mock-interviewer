import { UserButton } from '@clerk/nextjs'
import React from 'react'
import AddNewInterview from './_components/AddNewInterview';
import InterviewList from './_components/InterviewList';

function Dashboard() {
  return (
    <>
      {/* Page Header */}
      <section className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl max-w-3xl text-white">
        <h2 className="font-bold text-3xl">Dashboard</h2>
        <p className="text-gray-200">
          Create and Start your AI Mock Mockup Interview
        </p>
      </section>

      {/* Add New Button Section */}
      <div className="flex justify-center mt-10">
        <div className="w-full text-white md:w-[450px]">
          <AddNewInterview />
        </div>
      </div>

      {/* Previous Interviews */}
      <section className="mt-10 text-white">
        <h2 className="text-2xl font-bold mb-4">Previous Mock Interviews</h2>

        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl">
          <InterviewList />
        </div>
      </section>
    </>
  )
}

export default Dashboard;
