"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main>
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-[#2d7c4c]/10 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[#2d7c4c] text-white">
              <span className="material-symbols-outlined">delete_sweep</span>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-[#2d7c4c]">CurbEase</span>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            <Link className="text-sm font-bold text-slate-700 hover:text-[#2d7c4c] transition-colors" href="#how-it-works">How It Works</Link>
            <Link className="text-sm font-bold text-slate-700 hover:text-[#2d7c4c] transition-colors" href="#pricing">Pricing</Link>
            <Link className="text-sm font-bold text-slate-700 hover:text-[#2d7c4c] transition-colors" href="#service-area">Service Area</Link>
            <Link className="text-sm font-bold text-slate-700 hover:text-[#2d7c4c] transition-colors" href="#reviews">Reviews</Link>
          </div>
          
          <div className="flex items-center gap-4">
            <a className="hidden sm:flex items-center gap-2 text-sm font-bold text-slate-700" href="tel:1-800-CURB">
              <span className="material-symbols-outlined text-[#2d7c4c] text-lg">call</span>
              (800) CURB-EASE
            </a>
            <Link 
              href="#check-availability"
              className="hidden sm:block rounded-lg bg-[#2d7c4c] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#2d7c4c]/90 transition-all shadow-md shadow-[#2d7c4c]/20"
            >
              Get Started
            </Link>
            
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="material-symbols-outlined text-2xl">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div 
          className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-2xl transition-all duration-300 ease-in-out transform origin-top ${
            isMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
          }`}
        >
          <div className="flex flex-col gap-6 p-8">
            <Link onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-700 hover:text-[#2d7c4c] transition-colors" href="#how-it-works">How It Works</Link>
            <Link onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-700 hover:text-[#2d7c4c] transition-colors" href="#pricing">Pricing</Link>
            <Link onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-700 hover:text-[#2d7c4c] transition-colors" href="#service-area">Service Area</Link>
            <Link onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-700 hover:text-[#2d7c4c] transition-colors" href="#reviews">Reviews</Link>
            <hr className="border-slate-50" />
            <div className="flex flex-col gap-4">
              <a onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-lg font-bold text-slate-700" href="tel:1-800-CURB">
                <span className="material-symbols-outlined text-[#2d7c4c]">call</span>
                (800) CURB-EASE
              </a>
              <Link 
                onClick={() => setIsMenuOpen(false)}
                href="#check-availability"
                className="w-full rounded-xl bg-[#2d7c4c] py-4 text-lg font-bold text-white shadow-xl shadow-[#2d7c4c]/30 active:scale-95 transition-transform text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 bg-white text-slate-900">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-8">
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2d7c4c]/10 px-3 py-1 text-xs font-bold text-[#2d7c4c]">
                  <span className="material-symbols-outlined text-sm">verified</span> Licensed & Insured
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2d7c4c]/10 px-3 py-1 text-xs font-bold text-[#2d7c4c]">
                  <span className="material-symbols-outlined text-sm">location_on</span> Local Service
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2d7c4c]/10 px-3 py-1 text-xs font-bold text-[#2d7c4c]">
                  <span className="material-symbols-outlined text-sm">money_off</span> No Hidden Fees
                </span>
              </div>
              <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight md:text-7xl">
                We Move Your Cans. <br />
                <span className="text-[#2d7c4c]">You Never Lift a Finger.</span>
              </h1>
              <p className="max-w-xl text-lg text-slate-700 leading-relaxed font-medium">
                Professional trash can curb-to-door service. Reliability you can trust, every single week. We handle the heavy lifting so you don&apos;t have to.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="#check-availability"
                  className="rounded-xl bg-[#2d7c4c] px-8 py-4 text-lg font-bold text-white shadow-xl shadow-[#2d7c4c]/30 hover:scale-105 transition-transform text-center inline-block"
                >
                  Check Availability
                </Link>
                <Link 
                  href="#how-it-works"
                  className="rounded-xl border-2 border-[#2d7c4c]/20 bg-white px-8 py-4 text-lg font-bold text-[#2d7c4c] hover:bg-[#2d7c4c]/5 transition-colors text-center inline-block"
                >
                  See How It Works
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-[#2d7c4c]/5 overflow-hidden">
                <img className="h-full w-full object-cover" alt="Professional service worker moving a green trash can" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4E6S4pYoOBTn3xkZdAYGGfDOkhENc_ZTwes-7We06DgoK2ILXbvj7dseh25A_8XY29g67fPq-JaomvbuxExEHPK0rh-DPOGXRuCDEaSLt40sdPQuE_qXWJP29DHJ4_cYogj6tQhoSQo1jEuUwdDTGkrdaLlRMkOf7a9E9NG9mqPY9M8DYRB_zWEfObbYotzvLCc9N8DISg51W4pUMcwMYUterKG-p5YIiaXABXSv4rXe-83snPeQCiDKmeFG6uz92cHMl3YjjNDaz" />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <img className="size-10 rounded-full border-2 border-white" alt="Customer avatar 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFNbSUuzpw33xiGgD8Yi55qo4laZQ2nCMd4yDcufzy42bU8mlZRc4UKygL-fwun0CHXSvCnhK4Zy3N2sIfelQpq7brLsQcAdVEY-vv8XWupiMWw0YyLyIY0OaM1YlLs2mgdkRF2jRFVaT9rAuVtQyblVr0cPxiCyMbGi6WcqoWov2V_-jZd5nolZB3oavnqTonJH5TKoT4s4Z3RnhZmP0LBI0CmyNVKw9vgvoOfAcavPdabtQMvsnUlSkrcYAo4EB4Yed2sf2hfHna" />
                    <img className="size-10 rounded-full border-2 border-white" alt="Customer avatar 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBN80pDyD9V7Z0uHJtiPOYZiCI1LW1lrXyhofBn-0LvTU_qFAPYgDaoB3gV0uXiRbAHWmpHuCG8GKzum6XM6HTapad9Sy22h9CgZko3AhUGj2vV8JCKaUn_MN0w4AW-ChkX8g17ZTctbcgopvapIIHDD0VLjeGZ0zEVeBncXvxQJ8QTv0qjwS3Kl3lBME-y54lLgAaNjuhUP73fvLSpikRa1R30wEUOlbf7Sk6pkgFzS1Z7GcglWJ8_CvuMvMEsInqm-o3HgYIEqSMZ" />
                    <img className="size-10 rounded-full border-2 border-white" alt="Customer avatar 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHY3ojFwz3u1RCB878-XQcv1DgC0Gs-5k_WWeDkjEOMM5TISYbg5X8kV0S1CkcpSc7NoW0F8Uv6cZo6fMCfb-0OEItXvzcgH0jKILP3Fw3vXtdyMJxmmOFFGK_XizX7X2j3Yk__-TVnTOMVWpbNtw0ryfqrDA_o-IdK1rXo5ih-2vIh0cu__MdTqUyApsIqWGFnmcscrQ0zb-wRXrVUhSB609QB3hVZ2svIiN2QZ6peczIUFmsAqotfjZD865T30cl7r6WVFRvzIpv" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">5,000+ Happy Neighbors</p>
                    <div className="flex items-center gap-0.5 text-yellow-400">
                      <span className="material-symbols-outlined text-sm">star</span>
                      <span className="material-symbols-outlined text-sm">star</span>
                      <span className="material-symbols-outlined text-sm">star</span>
                      <span className="material-symbols-outlined text-sm">star</span>
                      <span className="material-symbols-outlined text-sm">star</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-white py-12 text-[#2d7c4c] border-y border-[#2d7c4c]/10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-extrabold tracking-tight text-[#2d7c4c]">4.9/5</span>
              <span className="text-sm font-medium uppercase tracking-widest opacity-80 text-slate-600">Google Rating</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-extrabold tracking-tight text-[#2d7c4c]">5k+</span>
              <span className="text-sm font-medium uppercase tracking-widest opacity-80 text-slate-600">Subscribers</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-extrabold tracking-tight text-[#2d7c4c]">4 yrs</span>
              <span className="text-sm font-medium uppercase tracking-widest opacity-80 text-slate-600">Serving Local</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-extrabold tracking-tight text-[#2d7c4c]">100%</span>
              <span className="text-sm font-medium uppercase tracking-widest opacity-80 text-slate-600">Reliable</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 md:py-32 bg-white text-slate-900" id="how-it-works">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-extrabold md:text-5xl">Simple. Hands-Off. Seamless.</h2>
            <p className="mt-4 text-lg text-slate-700 font-medium">We’ve perfected the process so you never have to think about trash day again.</p>
          </div>
          <div className="relative grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Step 1 */}
            <div className="relative flex flex-col items-center text-center">
              <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-[#2d7c4c] text-white shadow-xl">
                <span className="material-symbols-outlined text-4xl">calendar_today</span>
              </div>
              <span className="absolute -top-4 right-1/4 text-8xl font-black text-[#2d7c4c]/5 select-none">1</span>
              <h3 className="mb-2 text-xl font-bold text-slate-900">Pick Your Plan</h3>
              <p className="text-sm text-slate-700 font-medium">Choose the schedule that fits your household needs.</p>
            </div>
            {/* Step 2 */}
            <div className="relative flex flex-col items-center text-center">
              <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-[#2d7c4c] text-white shadow-xl">
                <span className="material-symbols-outlined text-4xl">notification_important</span>
              </div>
              <span className="absolute -top-4 right-1/4 text-8xl font-black text-[#2d7c4c]/5 select-none">2</span>
              <h3 className="mb-2 text-xl font-bold text-slate-900">Get Notified</h3>
              <p className="text-sm text-slate-700 font-medium">We text you when we&apos;re en route to your neighborhood.</p>
            </div>
            {/* Step 3 */}
            <div className="relative flex flex-col items-center text-center">
              <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-[#2d7c4c] text-white shadow-xl">
                <span className="material-symbols-outlined text-4xl">move_up</span>
              </div>
              <span className="absolute -top-4 right-1/4 text-8xl font-black text-[#2d7c4c]/5 select-none">3</span>
              <h3 className="mb-2 text-xl font-bold text-slate-900">Curb to Door</h3>
              <p className="text-sm text-slate-700 font-medium">We move the cans to the curb and back after pickup.</p>
            </div>
            {/* Step 4 */}
            <div className="relative flex flex-col items-center text-center">
              <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-[#2d7c4c] text-white shadow-xl">
                <span className="material-symbols-outlined text-4xl">task_alt</span>
              </div>
              <span className="absolute -top-4 right-1/4 text-8xl font-black text-[#2d7c4c]/5 select-none">4</span>
              <h3 className="mb-2 text-xl font-bold text-slate-900">Enjoy Freedom</h3>
              <p className="text-sm text-slate-700 font-medium">Rest easy knowing it&apos;s handled. No more missed mornings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-white py-24 md:py-32 text-slate-900" id="pricing">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-extrabold md:text-5xl">Pricing Plans</h2>
            <p className="mt-4 text-lg text-slate-700 font-medium">Simple, transparent pricing with no long-term contracts.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Plan 1 */}
            <div className="rounded-3xl bg-white p-8 shadow-xl transition-transform hover:-translate-y-2">
              <h3 className="text-xl font-bold">Bi-Weekly</h3>
              <p className="mt-2 text-sm text-slate-600 font-medium">Perfect for smaller households.</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">$19</span>
                <span className="text-slate-600">/mo</span>
              </div>
              <ul className="mt-8 flex flex-col gap-4">
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> 2 visits per month
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> Text reminders
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> Up to 2 cans
                </li>
              </ul>
              <button className="mt-10 w-full rounded-xl border-2 border-[#2d7c4c]/20 py-3 font-bold text-[#2d7c4c] hover:bg-[#2d7c4c] hover:text-white transition-all">Select Plan</button>
            </div>
            {/* Plan 2 (Highlighted) */}
            <div className="relative rounded-3xl bg-white p-8 shadow-2xl ring-4 ring-[#2d7c4c] transition-transform hover:-translate-y-2">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#2d7c4c] px-4 py-1 text-xs font-bold text-white uppercase tracking-widest">Most Popular</div>
              <h3 className="text-xl font-bold">Weekly Plan</h3>
              <p className="mt-2 text-sm text-slate-600 font-medium">Our standard full-service plan.</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">$29</span>
                <span className="text-slate-600">/mo</span>
              </div>
              <ul className="mt-8 flex flex-col gap-4">
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> 4-5 visits per month
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> Real-time tracking
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> Up to 3 cans
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> Holiday schedule coverage
                </li>
              </ul>
              <button className="mt-10 w-full rounded-xl bg-[#2d7c4c] py-3 font-bold text-white shadow-lg shadow-[#2d7c4c]/30 hover:bg-[#2d7c4c]/90 transition-all">Select Plan</button>
            </div>
            {/* Plan 3 */}
            <div className="rounded-3xl bg-white p-8 shadow-xl transition-transform hover:-translate-y-2">
              <h3 className="text-xl font-bold">Premium Annual</h3>
              <p className="mt-2 text-sm text-slate-600 font-medium">Maximum savings for homeowners.</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900">$299</span>
                <span className="text-slate-600">/yr</span>
              </div>
              <p className="mt-2 text-xs font-bold text-[#2d7c4c] uppercase tracking-tighter italic">Save 15% yearly</p>
              <ul className="mt-8 flex flex-col gap-4">
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> All Weekly features
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> Unlimited cans
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> Priority support
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
                  <span className="material-symbols-outlined text-[#2d7c4c] font-bold">check</span> Can cleaning (2x per year)
                </li>
              </ul>
              <button className="mt-10 w-full rounded-xl border-2 border-[#2d7c4c]/20 py-3 font-bold text-[#2d7c4c] hover:bg-[#2d7c4c] hover:text-white transition-all">Select Plan</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-white text-slate-900" id="reviews">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-extrabold md:text-5xl">Neighborhood Reviews</h2>
              <p className="mt-4 text-lg text-slate-700 font-medium">Join over 5,000+ neighbors who trust CurbEase.</p>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-xl border border-slate-100">
              <div className="flex flex-col items-center px-4 border-r border-slate-100">
                <span className="text-2xl font-black text-slate-900">4.9</span>
                <div className="flex text-yellow-400">
                  <span className="material-symbols-outlined text-sm">star</span>
                  <span className="material-symbols-outlined text-sm">star</span>
                  <span className="material-symbols-outlined text-sm">star</span>
                  <span className="material-symbols-outlined text-sm">star</span>
                  <span className="material-symbols-outlined text-sm">star</span>
                </div>
              </div>
              <div className="flex items-center gap-3 pr-4">
                <img alt="Google" className="w-8" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgrLjftiNni90qLVQWuDUi6IDAzcLC7Qlq-vPx7-zSvIsoNRV1swIdFcxWEghPjEkHgJthiCYRI5hvB_jzJJ0vHZ7Mbem2FALjM4bwLldebnzYbrhqbqhVXq0lHMD8ib2Huzl5Enr1MdPXadx68jWIEdLNDe9xx_17p58mirhza6yAU9mUdrURFzFLsc8EtJ5SMy1oA0DhHx2AFCKcaG9AFs8u5Tt05jUK5OzW5fObfbBJ7xgLWlPZrlRknEYzmwbt0NUFbjVy06ns" />
                <span className="text-sm font-bold text-slate-500">Verified Rating</span>
              </div>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Review 1 */}
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <div className="mb-4 flex text-yellow-400">
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
              </div>
              <p className="mb-6 italic leading-relaxed text-slate-700 dark:text-slate-300">&quot;Life changer! I travel a lot for work and used to constantly worry about my trash cans sitting on the curb for days. Now I don&apos;t even think about it.&quot;</p>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-[#2d7c4c]/20 overflow-hidden">
                  <img className="h-full w-full object-cover" alt="Reviewer Jane Miller" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCz7qGwxRCcwh65bvmQhDmUQ_dezFHUreFS15MFoRRyimqmcOyNnvcG80LU5V5VHWy2ktV63X-4JN-RTl2GJKF7M5VgXZkP2s1GliLY_7Fhfr5PwOl83MCuMHV_H5ZUWKR4AT4M8KIfNz298CLq3BEwL_sufN0o7Vfd9XQZYcb3J8d0jj3xEKYBI_ZICvy8_LptQzUNd-XO1jAOEeOesJ6NwBEFW_VJhFFamyE-nG9LsgAGVbU488rxKHi4IKnGMpHDsKT0BhdvSGXq" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Jane Miller</h4>
                  <p className="text-xs text-slate-600">Oakwood Heights</p>
                </div>
              </div>
            </div>
            {/* Review 2 */}
            <div className="rounded-2xl bg-white p-8 shadow-lg dark:bg-slate-800 border-t-4 border-[#2d7c4c]">
              <div className="mb-4 flex text-yellow-400">
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
              </div>
              <p className="mb-6 italic leading-relaxed text-slate-700 dark:text-slate-300">&quot;The service is always reliable and the team is so friendly. It&apos;s worth every penny just to have one less chore to worry about.&quot;</p>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-[#2d7c4c]/20 overflow-hidden">
                  <img className="h-full w-full object-cover" alt="Reviewer Mike Ross" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSU654VGaVpSH23DtgqC1VSrVme2JizNzNKSPAajFKIkBJ15btzKcF7aDCEjYas6dsH0ED64F4aDC7dJl28zm3ZGgGHNApCdubcHSl38lpALsVOtgjCHzt6XBZE6Dt7fghWiyyUSOCznsmItK_lTlt7r9-7dOAM-w04nAvSbG7MH8vvF0PKDR_eNjtF8AIBoVEkebdW9ftlwSvqKrvtoO2Vy87AuiUTq1QLC-nwfujlVEvcM7yz0-quFY-rBl-ty56FzDfi-NfdppU" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Mike Ross</h4>
                  <p className="text-xs text-slate-600">Maple Creek</p>
                </div>
              </div>
            </div>
            {/* Review 3 */}
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <div className="mb-4 flex text-yellow-400">
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
              </div>
              <p className="mb-6 italic leading-relaxed text-slate-700 dark:text-slate-300">&quot;Professional, punctual, and polite. They&apos;ve never missed a week in the two years I&apos;ve been using them. Highly recommend to everyone.&quot;</p>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-[#2d7c4c]/20 overflow-hidden">
                  <img className="h-full w-full object-cover" alt="Reviewer Sarah Chen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbQuzHV2uGSipmj3VkaPCPjGzABveUvHnh0L5GWc1Cgmz0UkHschqxMoaYmhUjWSBGCRr6gqDumzVP8jnmvNGiMtkAqm6gTRb95yIRuvNt6azvPFhAFf2XnB0UB00Q7drElWkS1ifB4icy-8XAhpPfoj0LIDKK83kBz0_clzBiAT8zWceBHVIvs2LGZO_SKYG2HXlVTc-GZP5dI3-mHF96RDad1W_G4NyVU-Bave0sxjDDmm45jAcDrWeYsm1T7lwiL0ZZXTwxpDao" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Sarah Chen</h4>
                  <p className="text-xs text-slate-600">Hilltop Estates</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="bg-white py-24 md:py-32 text-slate-900" id="service-area">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="flex flex-col gap-8">
              <h2 className="text-3xl font-extrabold md:text-5xl">Where We Work</h2>
              <p className="text-lg text-slate-700 font-medium">We&apos;re currently serving several neighborhoods and expanding rapidly. See if your street is on our route.</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-[#2d7c4c]">check_circle</span> Oakwood Heights
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-[#2d7c4c]">check_circle</span> Maple Creek
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-[#2d7c4c]">check_circle</span> Hilltop Estates
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-[#2d7c4c]">check_circle</span> River Ridge
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-[#2d7c4c]">check_circle</span> Piney Woods
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-[#2d7c4c]">check_circle</span> Summit Park
                </div>
              </div>
              <div className="mt-4 rounded-xl bg-[#2d7c4c]/10 p-6 border border-[#2d7c4c]/20">
                <p className="font-bold text-[#2d7c4c]">Not in your area yet?</p>
                <p className="text-sm">Sign up for our waitlist and be the first to know when we arrive.</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <img className="w-full grayscale hover:grayscale-0 transition-all duration-700" alt="Map showing highlighted service areas" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOUxIVzUtqv1RcMDhSzies8jdh3xeXzqjOKIlh1ooz0Y5H5F_yGqk8tLdEKx5w8gCz7XqdSPZNXy8BsZpbteACFPD9b7X01Qj9rmPMkTdOOa3kRCclP7vJfQur8u0npapIG-hJgkBfXd1okc2Z0XHcJyObLbcPLkInUb2MOkcoOHa3sILi2cAAp51IMkl2vVptyKWzvjMSyB6kspztVAFOXDsqXexSRbHTVmdzL2EA3CRqNH5KW9prqYI9vzy5NXxG1TeIvZ5rqRVc" />
            </div>
          </div>
        </div>
      </section>

      {/* Sign-Up Form */}
      <section className="py-24 md:py-32" id="check-availability">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-3xl bg-white border border-slate-200 text-slate-900 shadow-xl">
            <div className="grid md:grid-cols-2">
              <div className="p-12 lg:p-20 bg-slate-50">
                <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl text-[#2d7c4c]">Join the Club.</h2>
                <p className="mt-6 text-lg text-slate-600">Spend your time on things that matter. Let us handle the trash. Start your service today in under 2 minutes.</p>
                <ul className="mt-10 flex flex-col gap-6">
                  <li className="flex items-start gap-4">
                    <span className="material-symbols-outlined rounded-full bg-[#2d7c4c]/10 p-1 text-[#2d7c4c]">done</span>
                    <div>
                      <p className="font-bold text-slate-900">No Contracts</p>
                      <p className="text-sm text-slate-600">Cancel or pause any time with one click.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="material-symbols-outlined rounded-full bg-[#2d7c4c]/10 p-1 text-[#2d7c4c]">done</span>
                    <div>
                      <p className="font-bold text-slate-900">Automated Billing</p>
                      <p className="text-sm text-slate-600">Secure, easy monthly payments.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="material-symbols-outlined rounded-full bg-[#2d7c4c]/10 p-1 text-[#2d7c4c]">done</span>
                    <div>
                      <p className="font-bold text-slate-900">Support Locally</p>
                      <p className="text-sm text-slate-600">Proudly family-owned and operated.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-12 lg:p-20 text-slate-900">
                <form className="grid gap-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold opacity-70">First Name</label>
                      <input className="rounded-lg border-slate-200 bg-slate-50 p-3 focus:border-[#2d7c4c] focus:ring-[#2d7c4c] dark:bg-slate-900/50 dark:border-slate-700" placeholder="John" type="text" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold opacity-70">Last Name</label>
                      <input className="rounded-lg border-slate-200 bg-slate-50 p-3 focus:border-[#2d7c4c] focus:ring-[#2d7c4c] dark:bg-slate-900/50 dark:border-slate-700" placeholder="Doe" type="text" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold opacity-70">Email Address</label>
                    <input className="rounded-lg border-slate-200 bg-slate-50 p-3 focus:border-[#2d7c4c] focus:ring-[#2d7c4c] dark:bg-slate-900/50 dark:border-slate-700" placeholder="john@example.com" type="email" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold opacity-70">Service Address</label>
                    <input className="rounded-lg border-slate-200 bg-slate-50 p-3 focus:border-[#2d7c4c] focus:ring-[#2d7c4c] dark:bg-slate-900/50 dark:border-slate-700" placeholder="123 Neighborhood Way" type="text" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold opacity-70">Phone Number</label>
                    <input className="rounded-lg border-slate-200 bg-slate-50 p-3 focus:border-[#2d7c4c] focus:ring-[#2d7c4c] dark:bg-slate-900/50 dark:border-slate-700" placeholder="(555) 000-0000" type="tel" />
                  </div>
                  <button className="mt-4 rounded-xl bg-[#2d7c4c] py-4 font-extrabold text-white shadow-xl shadow-[#2d7c4c]/20 hover:scale-[1.02] transition-transform" type="submit">
                    Request Quote
                  </button>
                  <p className="text-center text-xs opacity-50">By clicking, you agree to our Terms of Service.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-24 pb-12 text-slate-900">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-4">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex size-10 items-center justify-center rounded-lg bg-[#2d7c4c] text-white">
                  <span className="material-symbols-outlined">delete_sweep</span>
                </div>
                <span className="text-xl font-extrabold tracking-tight text-[#2d7c4c]">CurbEase</span>
              </div>
              <p className="mt-6 max-w-xs text-slate-600">Taking the weight off your shoulders since 2020. Your local partner for a cleaner, easier home life.</p>
            </div>
            <div>
              <h4 className="mb-6 font-bold uppercase tracking-widest text-[#2d7c4c] text-sm">Quick Links</h4>
              <ul className="flex flex-col gap-4 text-slate-600">
                <li><Link className="hover:text-[#2d7c4c] transition-colors" href="#">Pricing Plans</Link></li>
                <li><Link className="hover:text-[#2d7c4c] transition-colors" href="#">How It Works</Link></li>
                <li><Link className="hover:text-[#2d7c4c] transition-colors" href="#">Service Area</Link></li>
                <li><Link className="hover:text-[#2d7c4c] transition-colors" href="#">Reviews</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-6 font-bold uppercase tracking-widest text-[#2d7c4c] text-sm">Contact Us</h4>
              <ul className="flex flex-col gap-4 text-slate-600">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#2d7c4c] text-lg">call</span>
                  (800) CURB-EASE
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#2d7c4c] text-lg">mail</span>
                  hello@curbease.com
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#2d7c4c] text-lg">pin_drop</span>
                  100 Eco Way, Green City
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-slate-100 pt-12 md:flex-row">
            <p className="text-sm text-slate-500">© 2024 CurbEase Services Inc. All rights reserved.</p>
            <div className="flex gap-8 text-slate-500">
              <Link className="hover:text-[#2d7c4c] transition-colors" href="#">Privacy Policy</Link>
              <Link className="hover:text-[#2d7c4c] transition-colors" href="#">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
