import React from 'react'

function GuestBook() {
  return (
    <section className="bg-background text-text px-6 py-24">
      <div className="max-w-4xl mx-auto text-start">
        <h1 className="text-3xl font-semibold font-mono">Guestbook</h1>
        <p className="mt-4 text-lg text-gray-400 max-w-2xl">
          Spread love here...
        </p>

        <div className="mt-10 p-6 bg-white/20 rounded-md flex flex-col justify-around">
          <div>
            <h3>Sign In The Guestbook</h3>
          </div>
          <div className='flex justify-around mt-4 gap-4 text-center'>
            <div className="bg-white/10 p-4 w-full rounded-sm">Github</div>
            <div className="bg-white/10 p-4 rounded-sm w-full">Google</div>
          </div>
        </div>
      </div>
      <div className='mt-10'>
        guest notes
      </div>
    </section>
  );
}

export default GuestBook
