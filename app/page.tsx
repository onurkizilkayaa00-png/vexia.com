                      <img src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80" alt="Latest" className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="col-span-8 space-y-1">
                      <h3 className="text-xl font-bold font-serif text-gray-900 group-hover:underline leading-snug">
                        Losing the ‘Big-Ass Truck’ Vote
                      </h3>
                      <p className="font-mono text-[10px] text-gray-600 uppercase font-bold pt-1">NICK MIROFF &bull; 6:00 AM ET</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* COLUMN 3 */}
            <div className="lg:col-span-3 space-y-8 lg:pl-2">
              <div className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-black pb-2">
                  <h2 className="text-2xl font-bold font-serif uppercase tracking-tight text-gray-900">
                    POPULAR
                  </h2>
                  <a href="#" className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-800 hover:underline">
                    See All
                  </a>
                </div>

                <div className="space-y-4 divide-y divide-gray-200 font-serif">
                  <div className="flex space-x-3 pt-0 first:pt-0">
                    <span className="text-red-600 font-serif italic font-normal text-xl">1</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">The Collapse of Cuba</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">ROBERT F. WORTH</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-3">
                    <span className="text-red-600 font-serif italic font-normal text-xl">2</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">Losing the ‘Big-Ass Truck’ Vote</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">NICK MIROFF</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-3">
                    <span className="text-red-600 font-serif italic font-normal text-xl">3</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">A Public Option for ... Groceries?</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">ROGÉ KARMA</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-3">
                    <span className="text-red-600 font-serif italic font-normal text-xl">4</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">Some Parents Are Rejecting Trump’s Free Money</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">TOLUSE OLORUNNIPA</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-3">
                    <span className="text-red-600 font-serif italic font-normal text-xl">5</span>
                    <div>
                      <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer leading-tight">A Halloween Myth That Can Finally Die</h4>
                      <p className="font-mono text-[10px] font-bold text-gray-700 uppercase mt-0.5">OLGA KHAZAN</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-b from-sky-900 via-blue-900 to-sky-950 text-white p-6 rounded-none text-center space-y-4 border border-blue-700 shadow-md">
                <p className="text-[11px] font-serif italic text-sky-200">The Atlantic</p>
                <h3 className="text-xl font-bold font-mono tracking-widest text-white uppercase">AI WATCHDOG</h3>
                <div className="bg-black/60 border border-sky-400/40 py-2 px-3 rounded font-mono text-xl font-bold tracking-widest text-sky-300">
                  108,623,915
                </div>
                <p className="text-[10px] font-mono tracking-widest text-sky-200 uppercase">WORKS TAKEN</p>
                <p className="text-xs font-serif text-sky-100 leading-relaxed px-1">
                  Track the creative works that tech companies are using to train their large language models.
                </p>
                <button type="button" className="bg-white text-black text-xs font-mono font-bold px-5 py-2 uppercase tracking-wider hover:bg-sky-100 transition-colors">
                  Search Now
                </button>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-baseline border-b border-black pb-2">
                  <h2 className="text-xl font-bold font-serif uppercase tracking-tight text-gray-900">NEWSLETTERS</h2>
                  <a href="#" className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-800 hover:underline">See All</a>
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-gray-900 hover:underline cursor-pointer">The Atlantic Daily</h4>
                  <p className="text-xs text-gray-700 leading-snug">Our daily guide to the biggest stories and ideas of the day.</p>
                </div>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* YOUTUBE SHORTS MODAL PLAYER */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-[360px] h-[640px] bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800 flex flex-col">
            <button 
              type="button" 
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-30 w-8 h-8 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black transition-colors"
            >
              ✕
            </button>
            <div className="absolute top-4 left-4 right-12 z-20 font-sans text-white text-xs font-semibold drop-shadow-md line-clamp-1">
              {activeVideo.title}
            </div>
            <div className="w-full h-full relative bg-gray-900 flex items-center justify-center">
              <iframe
                src={`${activeVideo.embedUrl}?autoplay=1&mute=0`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
