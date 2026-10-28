{/* MOST POPULAR SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-12 border-t border-gray-300 font-serif">
          <div className="flex justify-between items-center pb-2 mb-6 border-b border-black">
            <div className="flex items-center space-x-2">
              <span className="w-[4.5px] h-5 bg-red-600 inline-block flex-shrink-0 -skew-x-12"></span>
              <h2 className="text-xl font-bold font-sans tracking-tight uppercase text-gray-900">
                MOST POPULAR
              </h2>
            </div>
            <a href="#" className="text-xs font-mono font-bold tracking-widest text-gray-800 hover:text-black uppercase">
              VIEW ALL &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* SOL BLOK: 3 DİKEY ÖNE ÇIKAN KART (MOBİLDE GİZLENDİ: 'hidden sm:grid') */}
            <div className="hidden sm:grid lg:col-span-6 grid-cols-1 sm:grid-cols-3 gap-4 border-b lg:border-b-0 lg:border-r border-gray-200 pb-8 lg:pb-0 lg:pr-6">
              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-lg bg-gray-900 border border-gray-200 h-[380px] shadow-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80" 
                    alt="Global Economics" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">ECONOMY</span>
                  <h3 className="text-lg font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    How Central Banks Are Re-Engineering Global Inflation Controls
                  </h3>
                </div>
              </div>

              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-lg bg-gray-900 border border-gray-200 h-[380px] shadow-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80" 
                    alt="Artificial Intelligence" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">TECH & AI</span>
                  <h3 className="text-lg font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    What Should You Do With Your Money in the Age of AI?
                  </h3>
                </div>
              </div>

              <div className="space-y-3 group cursor-pointer">
                <div className="overflow-hidden rounded-lg bg-gray-900 border border-gray-200 h-[380px] shadow-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80" 
                    alt="Geopolitics" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-red-600 uppercase tracking-widest block">WORLD AFFAIRS</span>
                  <h3 className="text-lg font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    The Silent Diplomatic Shifts Reshaping Eastern Europe
                  </h3>
                </div>
              </div>
            </div>

            {/* SAĞ BLOK: 6'LI IZGARA HABER LİSTESİ */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-3 gap-x-6 gap-y-5">
              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" alt="Immigration Reform" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    When ICE Comes for a MAGA Supporter
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">CONOR FRIEDERSDORF</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80" alt="Aviation Tech" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    The Pants That Define the Cool Millennial Mom
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">LILY MEYER</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80" alt="Elections" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Israeli Election Results Hazy, Try Again
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">GRAEME WOOD</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=400&q=80" alt="Workplace" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    Why So Many Men Aren’t Working Anymore
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">KEITH HUMPHREYS</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=400&q=80" alt="Diplomacy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    The Collapse of Cuba and What Comes Next
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">ROBERT F. WORTH</p>
                </div>
              </Link>

              <Link className="group flex gap-4 items-stretch min-h-[150px]" href="#">
                <div className="relative w-[42%] flex-shrink-0 overflow-hidden rounded-xs bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80" alt="Leadership" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 flex flex-col justify-start space-y-1.5">
                  <h4 className="text-[18px] font-normal font-serif text-gray-900 group-hover:underline leading-snug">
                    The Limits of ‘Radical Transparency’ in Modern Media
                  </h4>
                  <p className="font-mono text-[10px] text-red-600 uppercase font-bold">MARK LEIBOVICH</p>
                </div>
              </Link>
            </div>

          </div>
        </section>
