"use client";
import React, { useState } from 'react';

export default function Home() {
  const [searchType, setSearchType] = useState<'One Way' | 'Multi-Stop'>('Multi-Stop');
  const [stops, setStops] = useState([
    { id: 1, placeholder: 'e.g. New Delhi', icon: 'trip_origin', color: 'text-primary' },
    { id: 2, placeholder: 'e.g. Jaipur', icon: 'location_on', color: 'text-tertiary' }
  ]);

  const handleAddStop = () => {
    setStops([
      ...stops,
      { id: Date.now(), placeholder: 'e.g. Udaipur', icon: 'location_on', color: 'text-tertiary' }
    ]);
  };

  const handleRemoveStop = (idToRemove: number) => {
    if (stops.length <= 2) return;
    setStops(stops.filter(stop => stop.id !== idToRemove));
  };

  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm dark:shadow-none">
        <nav className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-bold tracking-tighter text-slate-900 dark:text-white font-headline">
            Voyage Elite
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a className="text-blue-600 dark:text-blue-400 font-semibold border-b-2 border-blue-600 text-sm tracking-wide" href="#">Destinations</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors text-sm tracking-wide" href="#">Multi-Stop</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors text-sm tracking-wide" href="#">Concierge</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors text-sm tracking-wide" href="#">Experiences</a>
          </div>
          <div className="flex items-center gap-6">
            <button className="material-symbols-outlined text-slate-600 hover:opacity-80 transition-opacity">search</button>
            <button className="bg-gradient-to-br from-primary to-primary-container text-white px-6 py-2.5 rounded-xl font-headline font-bold text-sm tracking-wide hover:scale-95 duration-200 ease-in-out">
              Book Now
            </button>
          </div>
        </nav>
      </header>
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-[921px] min-h-[700px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img alt="Luxury destination Agra" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmoSMLRPDyLYIWP8XNLHKb4Im9GrdRtHpy9LSIH984k4AJOl5eQTHYIQYp_AAWKLK_ogD9HZiQr-lhgsn2SuoH8pWvTdq6lBhjjQ-iurZ0YWObdKXlHjGnPiBSSOcfyDoaHAPwy9RLAW5bk3Wb0-fTfk8uIaqNojkP0SfOZ7iPO_AV34e93EoF75m5iCYoLj0cDvx-RNyqLq0g9n2WnyXx-qRaR9mSqsPvrEPdUrINrSCO2jvY-9QIEd_7EXHFJmoZwrTukL25TNc"/>
            <div className="absolute inset-0 hero-gradient"></div>
          </div>
          <div className="relative z-10 w-full max-w-6xl px-6">
            <div className="mb-12 text-center md:text-left">
              <h1 className="font-headline font-extrabold text-5xl md:text-7xl text-white mb-6 leading-[1.1] tracking-tight">
                Elevate Every <br/><span className="text-secondary-container">Indian Journey.</span>
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-xl font-body">
                Bespoke itineraries, elite fleet, and the wisdom of a digital concierge for the discerning traveler.
              </p>
            </div>
            {/* Glassmorphism Search Widget */}
            <div className="glass-panel rounded-3xl p-8 shadow-2xl border border-white/20">
              <div className="flex flex-col gap-8">
                {/* Search Type Toggle */}
                <div className="flex gap-4">
                  <button 
                    onClick={() => { setSearchType('One Way'); setStops(stops.slice(0, 2)); }} 
                    className={`px-6 py-2 rounded-full font-label font-semibold text-xs uppercase tracking-widest transition-colors ${searchType === 'One Way' ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'}`}
                  >
                    One Way
                  </button>
                  <button 
                    onClick={() => setSearchType('Multi-Stop')} 
                    className={`px-6 py-2 rounded-full font-label font-semibold text-xs uppercase tracking-widest transition-colors ${searchType === 'Multi-Stop' ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'}`}
                  >
                    Multi-Stop
                  </button>
                </div>
                {/* Multi-stop Flow */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  {stops.map((stop, index) => (
                    <React.Fragment key={stop.id}>
                      {/* Stop Input */}
                      <div className="md:col-span-3 space-y-2 relative group">
                        <label className="block text-on-surface-variant font-label font-semibold text-[10px] uppercase tracking-wider ml-1">
                          {index === 0 ? 'Departure City' : index === stops.length - 1 ? 'Destination' : `Stop ${index + 1}`}
                        </label>
                        <div className="bg-surface-container-lowest border border-outline-variant/20 p-4 rounded-xl flex items-center gap-3 relative">
                          <span className={`material-symbols-outlined ${stop.color}`} style={{ fontVariationSettings: "'FILL' 1" }}>{stop.icon}</span>
                          <input className="bg-transparent border-none focus:ring-0 outline-none text-on-surface font-headline font-semibold p-0 w-full pr-6" placeholder={stop.placeholder} type="text" />
                          
                          {index > 0 && index < stops.length - 1 && searchType === 'Multi-Stop' && (
                            <button 
                              onClick={() => handleRemoveStop(stop.id)} 
                              className="absolute right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-error/10 hover:bg-error/20 rounded-full w-6 h-6 flex items-center justify-center"
                              title="Remove stop"
                            >
                              <span className="material-symbols-outlined text-[14px] text-error">close</span>
                            </button>
                          )}
                        </div>
                      </div>
                      
                      {/* Arrow Separator */}
                      {index < stops.length - 1 && (
                        <div className="hidden md:flex md:col-span-1 justify-center pb-5">
                          <span className="material-symbols-outlined text-outline-variant">trending_flat</span>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                  
                  {/* Date Selection */}
                  <div className="md:col-span-3 space-y-2">
                    <label className="block text-on-surface-variant font-label font-semibold text-[10px] uppercase tracking-wider ml-1">Travel Date</label>
                    <div className="bg-surface-container-lowest border border-outline-variant/20 p-4 rounded-xl flex items-center gap-3">
                      <span className="material-symbols-outlined text-outline">calendar_today</span>
                      <input className="bg-transparent border-none outline-none focus:ring-0 text-on-surface font-headline font-semibold p-0 w-full" type="date" />
                    </div>
                  </div>
                  {/* Main CTA */}
                  <div className="md:col-span-2">
                    <button className="w-full bg-gradient-to-br from-primary to-primary-container text-white h-14 rounded-xl font-headline font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                      EXPLORE
                    </button>
                  </div>
                </div>
                {/* Add Stop Interaction */}
                {searchType === 'Multi-Stop' && (
                  <div className="flex items-center gap-3 group cursor-pointer w-fit" onClick={handleAddStop}>
                    <div className="w-8 h-8 rounded-full border-2 border-dashed border-primary/40 flex items-center justify-center group-hover:border-primary transition-colors">
                      <span className="material-symbols-outlined text-primary text-sm">add</span>
                    </div>
                    <span className="text-primary font-headline font-bold text-sm select-none">Add a stop to your journey</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
        {/* Value Proposition Section (Bento Inspired) */}
        <section className="py-24 px-8 max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="font-headline font-extrabold text-4xl text-on-surface mb-4">Redefining Indian Travel</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface-container-low p-10 rounded-[2rem] flex flex-col items-start gap-6 border border-white">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-xl mb-3">Elite Safety</h3>
                <p className="text-on-surface-variant leading-relaxed">Rigorous multi-point inspections and professionally trained chauffeurs ensure peace of mind on every mile.</p>
              </div>
            </div>
            <div className="bg-surface-container-low p-10 rounded-[2rem] flex flex-col items-start gap-6 border border-white">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>airline_seat_recline_extra</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-xl mb-3">Premium Comfort</h3>
                <p className="text-on-surface-variant leading-relaxed">Custom interiors, ergonomic seating, and climate control designed for the long-haul Indian terrain.</p>
              </div>
            </div>
            <div className="bg-surface-container-low p-10 rounded-[2rem] flex flex-col items-start gap-6 border border-white">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>doorbell</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-xl mb-3">Personal Concierge</h3>
                <p className="text-on-surface-variant leading-relaxed">From hotel bookings to local hidden gems, our dedicated travel managers curate your entire experience.</p>
              </div>
            </div>
          </div>
        </section>
        {/* Service Showcase: Elite Fleet */}
        <section className="bg-surface-container py-24">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <p className="text-primary font-label font-bold tracking-[0.2em] uppercase mb-2">Our Signature Collection</p>
                <h2 className="font-headline font-extrabold text-4xl md:text-5xl text-on-surface">The Elite Fleet</h2>
              </div>
              <button className="text-primary font-headline font-bold flex items-center gap-2 group">
                Explore Full Fleet
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="group cursor-pointer">
                <div className="relative rounded-[2.5rem] overflow-hidden mb-6 aspect-[16/9]">
                  <img alt="Luxury Bus" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-NWeOwwREFd2pMnPoM4wI1RDV2y-hGbapkC9qbg20K4ow9ezR0kh6VfzrVBWZgqTW0CJFZtPAOBGA_FO2gHCkFTr8IiasXm9W-lUoT6Bhh0GeE7Yyh2P5R2xzpN6dTHeUl6yYlso8u4KshEQn2FxSmWxcomcHmMSASK2HdM9g9UKO9oeAkKed-6aB5bd6SZXJzpqZBolo-rcSUgBssWzXBCzz8wcykFq64Mj97gmYe7bOsSfSMKR_DRkM1I15_6xg4RqaSe59KkI"/>
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase text-slate-800">Platinum Class</div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-headline font-extrabold text-2xl mb-1">Elite Voyager 45</h4>
                    <p className="text-on-surface-variant font-medium">Ultra-luxury coach with personal entertainment pods</p>
                  </div>
                  <div className="text-right">
                    <p className="text-on-surface-variant font-label text-xs uppercase mb-1">Capacity</p>
                    <p className="font-headline font-bold text-on-surface">45 Seats</p>
                  </div>
                </div>
              </div>
              <div className="group cursor-pointer">
                <div className="relative rounded-[2.5rem] overflow-hidden mb-6 aspect-[16/9]">
                  <img alt="Luxury Tempo Traveller" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD59Lr_sFKFohaEd1mQLGJFMjCfMpENVKeDERO16poZ0FySkTEV3Ad1JlcMPDP-mnqM5qIvnq_1pgmr3mIOqm2DuP8wTOWqf3pKTE9c_SCzMzOZf-e0RXF0x3qZPuhkg6xhv0UiqCnQf79zZ4N5t8QfEfAzDuBGy-crIF5F5bGHyKL9RpoyoQaiUxcKgRVmHBSDvcppiq8ZP5JT0pO6HqyhXUL_0QtaT0xp5Gn2WanI8H-Hix0_hc5aL1qyCddstQHPis5z_bjjzB4"/>
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase text-slate-800">Executive Series</div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-headline font-extrabold text-2xl mb-1">Stellar Sprinter 12</h4>
                    <p className="text-on-surface-variant font-medium">Bespoke tempo traveller for intimate family escapes</p>
                  </div>
                  <div className="text-right">
                    <p className="text-on-surface-variant font-label text-xs uppercase mb-1">Capacity</p>
                    <p className="font-headline font-bold text-on-surface">12 Seats</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Asymmetric Editorial Section */}
        <section className="py-24 px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5 order-2 md:order-1">
              <h2 className="font-headline font-extrabold text-4xl mb-8 leading-tight">Curating Destinations <br/>Beyond the Guidebook.</h2>
              <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
                Voyage Elite isn't just about the journey; it's about the soul of the destination. Our concierge team works with local historians and cultural experts to ensure your visit to places like Udaipur or Hampi is deeply immersive.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <div>
                    <p className="font-headline font-bold text-lg">VIP Access</p>
                    <p className="text-on-surface-variant text-sm">Skip-the-line privileges at major heritage sites.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <div>
                    <p className="font-headline font-bold text-lg">Private Dining</p>
                    <p className="text-on-surface-variant text-sm">Curation of royal dining experiences in palace hotels.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-7 order-1 md:order-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img alt="Hampi Heritage" className="rounded-3xl w-full h-72 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBixABgkoyuwpaLiOIQlaaR3cOjxqH_nJmPoUWKRU8xbjKm1UD17yBnVGMVOrN5iE39uC1nZUrClHPAZOMTr095CMyZ0YhOyqc6GB5qOIp3CkIq4hchwWtt-j9x5Np3TSP0HlpIViZ7OkaA4Jp6_xTcmTIhjNGcFS-H5Faq_PQ5b02ubszd4QxZj_sLN64Nn4rTLbr5xvCFf86HIsmUDcwQYb-JNXU5GZkswdcxyIkl15DtUHn_UiSPIT1GNCZ1nw0bIwsw-AGqJUw"/>
                  <img alt="Udaipur Lake" className="rounded-3xl w-full h-48 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPTRWCAueC6gY1HGtQKDmLb9QrEH085BCfVS1EANH9NRbx2dZzX1AWd5Ucg8MGZM5atB9n_7C9QPSZNEzdFf_eP9uyaqYSH33j4UfigmRCt8kwJZ_kjWhGQjDAnhxC_6W61JiuiOYBoB8gRGtwPHVxfgI2hdbQyaz0iYLMuttUB-62DvjAsmStopH430RZ6mp5WWHtys3Qwn89IAAeNGPkOVe9m1WOOis-nQUX-0zhQeplu1sSbI_cEXQm9h1CCck7lpEkS1Zj4ko"/>
                </div>
                <div className="pt-12">
                  <img alt="Luxury Dining" className="rounded-3xl w-full h-[32rem] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeOcGCXIi17j0jEUFyeqqde5FiMWb0rsQZc3RXYgZMLRoAY-oPC0-mAh5L2UpWsesmqAO33K6o4RfJUpZdNRuHNcU1YTK6yNOz22QfiluBGz9Py4NwIsn5uXTW2OG7i4Q1TMDQ0btQKLyDaOOXoavkARofdnt5zePvvSK8fZN6SWsUPri480r3ez93SYBWEDZLaUeNvJGarVL-zlzIXWZEy9wPVXDb7mspU1qR80RnOjLkD64T13G-SRPLSlCRU7x5DMitwx8gaRA"/>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="w-full rounded-t-3xl mt-20 bg-slate-50 dark:bg-slate-950">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-16 max-w-7xl mx-auto">
          <div className="md:col-span-1">
            <div className="text-lg font-bold text-slate-900 dark:text-white mb-4 font-headline">Voyage Elite</div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">Redefining the standards of premium group travel across the Indian subcontinent since 2024.</p>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary cursor-pointer hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-xl">share</span>
              </button>
            </div>
          </div>
          <div>
            <h5 className="font-headline font-bold text-sm mb-6 uppercase tracking-widest text-on-surface">Experience</h5>
            <ul className="space-y-4">
              <li><a className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm" href="#">Destinations</a></li>
              <li><a className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm" href="#">Fleet Details</a></li>
              <li><a className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm" href="#">Multi-Stop Builder</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-headline font-bold text-sm mb-6 uppercase tracking-widest text-on-surface">Concierge</h5>
            <ul className="space-y-4">
              <li><a className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm" href="#">Contact Concierge</a></li>
              <li><a className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm" href="#">Travel Insurance</a></li>
              <li><a className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm" href="#">Private Tours</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-headline font-bold text-sm mb-6 uppercase tracking-widest text-on-surface">Support</h5>
            <ul className="space-y-4">
              <li><a className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm" href="#">Privacy Policy</a></li>
              <li><a className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm" href="#">Terms of Service</a></li>
              <li><a className="text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm" href="#">Feedback</a></li>
            </ul>
          </div>
        </div>
        <div className="px-12 py-8 border-t border-outline-variant/10 text-center text-slate-500 text-xs">
          © {new Date().getFullYear()} Voyage Elite Concierge. All rights reserved.
        </div>
      </footer>
    </>
  );
}
