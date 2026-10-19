import Link from 'next/link'

export default function PostDetailPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-gray-900 font-serif">
      {/* Top Header */}
      <header className="border-b border-gray-200 py-4">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold font-serif text-red-700">TheVexia</Link>
          <div className="font-sans text-xs flex gap-4 uppercase tracking-widest text-gray-600">
            <Link href="/" className="hover:text-black">Home</Link>
            <span className="text-gray-400">/</span>
            <span>Ideas</span>
          </div>
        </div>
      </header>

      {/* Post Article Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        {/* Category & Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="font-sans text-xs font-bold tracking-widest text-red-700 uppercase mb-3 block">IDEAS</span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">America Is Now an Ally of Russia</h1>
          <p className="text-xl text-gray-600 italic mb-4">Donald Trump has abandoned the Western order.</p>
          <p className="font-sans text-sm font-semibold tracking-wider text-gray-800 uppercase">By Tom Nichols</p>
        </div>

        {/* Hero Image Continuation */}
        <div className="mb-8">
          <div className="aspect-[16/9] w-full bg-gray-100 overflow-hidden mb-2">
            <img 
              src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1200" 
              alt="Main Story" 
              className="w-full h-full object-cover"
            />
          </div>
          <p className="font-sans text-[11px] text-gray-500 text-center">Andrew Caballero-Reynolds / AFP / Getty</p>
        </div>

        {/* Meta Bar */}
        <div className="border-y border-gray-200 py-3 my-8 flex justify-between items-center font-sans text-xs text-gray-500 uppercase tracking-widest">
          <span>OCTOBER 19, 2026</span>
          <div className="flex gap-4">
            <button className="hover:text-black">Share</button>
            <button className="hover:text-black">Discuss (128)</button>
            <button className="hover:text-black">Save</button>
          </div>
        </div>

        {/* Article Body */}
        <div className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-800 space-y-6">
          <p className="first-letter:text-6xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-none">
            In the past week, the news ecosystem has shifted dramatically toward fully autonomous content orchestration. As systems evolve, digital journals adopt refined typography and seamless visual storytelling to elevate readers’ experiences.
          </p>
          <p>
            The integration of artificial intelligence into modern journalism does not merely accelerate production—it redefines how articles are curated, verified, and delivered globally across distributed node networks.
          </p>
        </div>
      </article>
    </div>
  )
}
