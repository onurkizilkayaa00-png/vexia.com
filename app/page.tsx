import Link from 'next/link'
import Image from 'next/image'

// Örnek dinamik veri yapısı (İleride AI veya CMS burayı besleyecek)
const mainStory = {
  slug: 'america-is-now-an-ally-of-russia',
  category: 'IDEAS',
  title: 'America Is Now an Ally of Russia',
  subtitle: 'Donald Trump has abandoned the Western order.',
  author: 'TOM NICHOLS',
  imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=1200', // Temsili yüksek çözünürlüklü görsel
  caption: 'Andrew Caballero-Reynolds / AFP / Getty'
}

const sideStoriesLeft = [
  {
    slug: 'siding-with-putin-is-a-huge-mistake',
    title: 'Siding With Putin Is a Huge Mistake',
    author: 'DAVID J. KRAMER, JOHN HERBST, AND WILLIAM TAYLOR',
    imageUrl: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=600'
  },
  {
    slug: 'mamdani-is-the-centrist-we-have-been-waiting-for',
    title: 'Mamdani Is the Centrist We’ve Been Waiting For',
    author: 'JONATHAN CHAIT',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600'
  }
]

const sideStoriesRight = [
  {
    slug: 'like-yesteryear-but-better',
    title: 'Like Yesteryear, but Better',
    author: 'STEPHANIE HAYES',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200'
  },
  {
    slug: 'decoupling-from-the-us-is-awkward',
    title: 'Decoupling From the U.S. Is Awkward',
    author: 'PHILIPPE LAGASSÉ',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200'
  },
  {
    slug: 'maine-has-changed-susan-collins-hasnt',
    title: 'Maine Has Changed. Susan Collins Hasn’t.',
    author: 'RUSSELL BERMAN',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200'
  }
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-gray-900 font-serif">
      {/* Top Header / Logo Bar */}
      <header className="border-b border-gray-200 py-6 text-center relative">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between font-sans text-xs tracking-widest uppercase">
          <div className="flex gap-4 text-gray-600">
            <button className="hover:text-black">Menu</button>
            <button className="hover:text-black">Search</button>
            <span className="hidden md:inline border-l pl-4 border-gray-300">Popular</span>
            <span className="hidden md:inline">Latest</span>
            <span className="hidden md:inline">Newsletters</span>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 top-2">
            <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-red-700">TheVexia</h1>
            <p className="text-[10px] tracking-[0.3em] font-sans italic text-gray-500 uppercase -mt-1 text-center">Autonomous Media</p>
          </div>
          <div className="flex gap-3 items-center">
            <button className="text-gray-600 hover:text-black hidden sm:inline">Sign In</button>
            <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-sm text-xs">Subscribe</button>
          </div>
        </div>
      </header>

      {/* Main Grid Section */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-8 border-b lg:border-b-0 lg:border-r border-gray-200 pr-0 lg:pr-6">
            {sideStoriesLeft.map((story) => (
              <Link key={story.slug} href={`/posts/${story.slug}`} className="group block">
                <div className="relative aspect-[4/3] w-full mb-3 bg-gray-100 overflow-hidden">
                  <img src={story.imageUrl} alt={story.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-bold leading-tight group-hover:underline mb-2">{story.title}</h3>
                <p className="font-sans text-[11px] font-bold tracking-wider text-gray-600 uppercase">{story.author}</p>
              </Link>
            ))}
          </div>

          {/* CENTER COLUMN - MAIN HERO (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-center border-b lg:border-b-0 lg:border-r border-gray-200 px-0 lg:px-4 text-center">
            <Link href={`/posts/${mainStory.slug}`} className="group block w-full">
              <div className="relative aspect-[16/10] w-full mb-4 bg-gray-100 overflow-hidden">
                <img src={mainStory.imageUrl} alt={mainStory.title} className="object-cover w-full h-full group-hover:scale-102 transition-transform duration-500" />
              </div>
              <p className="font-sans text-[10px] text-gray-500 mb-2">{mainStory.caption}</p>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-3 group-hover:underline">{mainStory.title}</h2>
              <p className="text-lg md:text-xl text-gray-700 italic mb-4">{mainStory.subtitle}</p>
              <p className="font-sans text-xs font-bold tracking-widest text-gray-800 uppercase">{mainStory.author}</p>
            </Link>
          </div>

          {/* RIGHT COLUMN (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-6 pl-0 lg:pl-2">
            {sideStoriesRight.map((story) => (
              <Link key={story.slug} href={`/posts/${story.slug}`} className="group flex gap-4 border-b border-gray-200 pb-4 last:border-0">
                <div className="flex-1">
                  <h4 className="text-base font-bold leading-snug group-hover:underline mb-2">{story.title}</h4>
                  <p className="font-sans text-[10px] font-bold tracking-wider text-gray-500 uppercase">{story.author}</p>
                </div>
                <div className="w-20 h-20 bg-gray-100 flex-shrink-0 overflow-hidden">
                  <img src={story.imageUrl} alt={story.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                </div>
              </Link>
            ))}
          </div>

        </div>
      </main>
    </div>
  )
}
