import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, Settings, Building2, Users2, ShieldCheck, CheckCircle2, ChevronDown } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 }
};

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50/40 to-white text-gray-800">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/50 border-b border-blue-100">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-blue-600 grid place-items-center text-white font-bold">TG</div>
            <span className="text-xl md:text-2xl font-extrabold tracking-tight text-blue-800">TimeTableGen</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="text-gray-700 hover:text-blue-700">Features</a>
            <a href="#how" className="text-gray-700 hover:text-blue-700">How it works</a>
            <a href="#faq" className="text-gray-700 hover:text-blue-700">FAQ</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-700">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#demo" className="hidden sm:inline-flex px-4 py-2 rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 transition">View Demo</a>
            <a href="/auth" className="inline-flex px-4 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition font-semibold">Get Started</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-blue-200 blur-3xl opacity-60" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-[26rem] w-[26rem] rounded-full bg-cyan-200 blur-3xl opacity-60" />
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={fadeInUp.initial} whileInView={fadeInUp.whileInView} viewport={fadeInUp.viewport} transition={fadeInUp.transition} className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm">Institute-first scheduling</span>
            <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight text-blue-900">
              AI-Powered Timetables for Schools, Colleges and Departments
            </h1>
            <p className="mt-5 text-gray-700 leading-relaxed">
              Automate timetable generation with hard and soft constraints: faculty availability, room capacity, labs, electives, clashes, and more. Save weeks of manual effort every semester.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="/auth" className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-white font-semibold shadow-sm hover:bg-blue-700 transition">Generate a Timetable</a>
              <a href="#features" className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-blue-700 font-semibold shadow ring-1 ring-blue-200 hover:bg-blue-50 transition">Explore Features</a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-blue-100">
                <div className="text-2xl font-extrabold text-blue-800">10x</div>
                <div className="text-xs text-gray-500">Faster Scheduling</div>
              </div>
              <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-blue-100">
                <div className="text-2xl font-extrabold text-blue-800">0</div>
                <div className="text-xs text-gray-500">Clash Errors</div>
              </div>
              <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-blue-100">
                <div className="text-2xl font-extrabold text-blue-800">100%</div>
                <div className="text-xs text-gray-500">Policy Compliance</div>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }} className="relative">
            <div className="relative mx-auto w-full max-w-md md:max-w-lg">
              <div className="rounded-2xl bg-white/80 backdrop-blur shadow-xl ring-1 ring-blue-100 p-4 md:p-6">
                <div className="rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">Dept. of Computer Science</div>
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-md bg-white/10 p-2">
                      <div className="opacity-80">Faculty</div>
                      <div className="text-sm font-bold">26</div>
                    </div>
                    <div className="rounded-md bg-white/10 p-2">
                      <div className="opacity-80">Courses</div>
                      <div className="text-sm font-bold">54</div>
                    </div>
                    <div className="rounded-md bg-white/10 p-2">
                      <div className="opacity-80">Rooms</div>
                      <div className="text-sm font-bold">31</div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> No overlaps across labs and electives</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Honors and Minor streams respected</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Faculty preferences and off-days</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Room capacities and equipment</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center">
            <div className="flex items-center gap-2 text-gray-500"><Building2 className="h-5 w-5" /><span>Universities</span></div>
            <div className="flex items-center gap-2 text-gray-500"><Users2 className="h-5 w-5" /><span>Departments</span></div>
            <div className="flex items-center gap-2 text-gray-500"><ShieldCheck className="h-5 w-5" /><span>Admin Offices</span></div>
            <div className="flex items-center gap-2 text-gray-500"><Clock className="h-5 w-5" /><span>Examination Cells</span></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gradient-to-b from-blue-50/60 to-white">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900">Purpose-built for Academic Constraints</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-gray-700">Model real-world rules without spreadsheets. Balance hard constraints with soft preferences.</p>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <motion.div initial={fadeInUp.initial} whileInView={fadeInUp.whileInView} viewport={fadeInUp.viewport} transition={{ duration: 0.5 }} className="bg-white p-6 rounded-2xl shadow-sm ring-1 ring-blue-100 hover:shadow-md transition">
              <CalendarDays className="text-blue-600 w-10 h-10 mb-3" />
              <h3 className="text-lg font-semibold">Conflict-free Scheduling</h3>
              <p className="mt-2 text-gray-600">Auto-detect clashes across teachers, rooms, batches, electives and labs.</p>
            </motion.div>
            <motion.div initial={fadeInUp.initial} whileInView={fadeInUp.whileInView} viewport={fadeInUp.viewport} transition={{ duration: 0.5, delay: 0.1 }} className="bg-white p-6 rounded-2xl shadow-sm ring-1 ring-blue-100 hover:shadow-md transition">
              <Settings className="text-blue-600 w-10 h-10 mb-3" />
              <h3 className="text-lg font-semibold">Customizable Rules</h3>
              <p className="mt-2 text-gray-600">Define institute policies: max periods/day, lab blocks, buffer slots, common hours.</p>
            </motion.div>
            <motion.div initial={fadeInUp.initial} whileInView={fadeInUp.whileInView} viewport={fadeInUp.viewport} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white p-6 rounded-2xl shadow-sm ring-1 ring-blue-100 hover:shadow-md transition">
              <Clock className="text-blue-600 w-10 h-10 mb-3" />
              <h3 className="text-lg font-semibold">Optimization Engine</h3>
              <p className="mt-2 text-gray-600">Minimize idle time, distribute loads fairly, and respect preferences.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900">How It Works</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <motion.div initial={fadeInUp.initial} whileInView={fadeInUp.whileInView} viewport={fadeInUp.viewport} transition={{ duration: 0.5, delay: 0.05 }} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
              <div className="text-sm font-semibold text-blue-600">Step 1</div>
              <h3 className="mt-1 text-lg font-semibold">Import Data</h3>
              <p className="mt-2 text-gray-600">Upload teachers, courses, rooms and batches from Excel/CSV or connect your SIS.</p>
            </motion.div>
            <motion.div initial={fadeInUp.initial} whileInView={fadeInUp.whileInView} viewport={fadeInUp.viewport} transition={{ duration: 0.5, delay: 0.15 }} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
              <div className="text-sm font-semibold text-blue-600">Step 2</div>
              <h3 className="mt-1 text-lg font-semibold">Set Constraints</h3>
              <p className="mt-2 text-gray-600">Choose hard and soft constraints: availabilities, capacities, lab pairing, and more.</p>
            </motion.div>
            <motion.div initial={fadeInUp.initial} whileInView={fadeInUp.whileInView} viewport={fadeInUp.viewport} transition={{ duration: 0.5, delay: 0.25 }} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-blue-100">
              <div className="text-sm font-semibold text-blue-600">Step 3</div>
              <h3 className="mt-1 text-lg font-semibold">Generate & Publish</h3>
              <p className="mt-2 text-gray-600">Generate conflict-free timetables and publish for faculty and students instantly.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gradient-to-b from-white to-blue-50/60">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-center text-3xl md:text-4xl font-extrabold text-blue-900">Frequently Asked Questions</h2>
          <div className="mt-10 divide-y divide-blue-100 rounded-2xl bg-white ring-1 ring-blue-100">
            {[
              { q: "Can we enforce institute-specific policies?", a: "Yes. You can configure rules for max periods/day, common hours, lab blocks, teacher off-days, and more." },
              { q: "Does it handle electives and minors?", a: "The engine prevents clashes across electives, minors and honors by modeling cross-batch dependencies." },
              { q: "How do we share timetables?", a: "Export to PDF/Excel or publish secure links for faculty and students." }
            ].map((item, idx) => (
              <details key={idx} className="group open:bg-blue-50/50 px-6 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-gray-800">
                  <span className="font-semibold">{item.q}</span>
                  <ChevronDown className="h-5 w-5 text-blue-600 transition group-open:rotate-180" />
                </summary>
                <p className="mt-2 text-gray-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-blue-100 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md bg-blue-600 grid place-items-center text-white font-bold">TG</div>
              <span className="text-lg font-extrabold text-blue-900">TimeTableGen</span>
            </div>
            <p className="mt-3 text-sm text-gray-600">AI-powered timetable generation for institutes. Reduce manual effort and eliminate clashes.</p>
          </div>
          <div className="text-sm">
            <div className="font-semibold text-blue-900">Links</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li><a href="#features" className="hover:text-blue-700">Features</a></li>
              <li><a href="#how" className="hover:text-blue-700">How it works</a></li>
              <li><a href="#faq" className="hover:text-blue-700">FAQ</a></li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="font-semibold text-blue-900">Contact</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li>📧 support@timetablegen.com</li>
              <li>📍 Pune, India</li>
            </ul>
            <a href="/auth" className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-700 transition">Get Started</a>
          </div>
        </div>
        <div className="border-t border-blue-100 py-4 text-center text-xs text-gray-500">© {new Date().getFullYear()} TimeTableGen. All rights reserved.</div>
      </footer>
    </div>
  );
};

export default LandingPage;