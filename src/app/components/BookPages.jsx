import { motion } from 'framer-motion';
import { Code, Palette, Megaphone, Search, ExternalLink, MapPin, Mail, Phone } from 'lucide-react';

// Animation Helper
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

// --- Page 1: Profile ---
export const ProfilePage = () => (
  <div className="h-full flex flex-col justify-between p-10 book-spine-left">
    <motion.div {...fadeInUp} className="flex flex-col items-center">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        <div className="relative w-36 h-36 bg-white rounded-2xl p-1 shadow-xl rotate-2 group-hover:rotate-0 transition-transform">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="Profile" 
            className="rounded-xl w-full h-full object-cover bg-slate-100" 
          />
        </div>
      </div>
      
      <h1 className="mt-8 text-3xl font-black text-slate-800 tracking-tighter uppercase">Mr. Skeleton</h1>
      <p className="text-sky-500 font-bold tracking-widest text-xs mt-2 uppercase">Full Stack Developer</p>
      
      <div className="mt-6 flex flex-col gap-3 w-full">
        <div className="flex items-center gap-3 text-slate-500 text-xs bg-slate-50 p-3 rounded-lg border border-slate-100">
          <Mail size={14} className="text-sky-500" /> <span>hello@skeleton.dev</span>
        </div>
        <div className="flex items-center gap-3 text-slate-500 text-xs bg-slate-50 p-3 rounded-lg border border-slate-100">
          <MapPin size={14} className="text-sky-500" /> <span>New York, USA</span>
        </div>
      </div>
    </motion.div>
  </div>
);

// --- Page 2: Experience ---
export const ExperiencePage = () => (
  <div className="h-full flex flex-col justify-between p-10 book-spine-right border-l border-slate-50">
    <div>
      <h2 className="text-xl font-black text-slate-800 mb-8 border-b-4 border-sky-500 w-fit pb-1">EXPERIENCE</h2>
      <div className="space-y-6">
        {[
          { role: "Senior Dev", co: "TechCorp", date: "2022 - 2024", color: "bg-sky-500" },
          { role: "Web Designer", co: "CreativeStudio", date: "2020 - 2022", color: "bg-indigo-500" },
          { role: "Junior Dev", co: "StartUp Inc", date: "2018 - 2020", color: "bg-emerald-500" }
        ].map((job, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative pl-6 border-l-2 border-slate-100"
          >
            <div className={`absolute -left-[7px] top-1 w-3 h-3 rounded-full ${job.color} ring-4 ring-white group-hover:scale-125 transition-transform`} />
            <p className="text-[10px] font-bold text-slate-400">{job.date}</p>
            <h4 className="font-bold text-slate-800 text-sm">{job.role}</h4>
            <p className="text-xs text-sky-500">{job.co}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

// --- Page 3: Services ---
export const ServicesPage = () => (
  <div className="h-full flex flex-col justify-between p-10 book-spine-left">
    <div>
      <h2 className="text-xl font-black text-slate-800 mb-8 uppercase tracking-tight">Expertise</h2>
      <div className="grid grid-cols-2 gap-4">
        {[
          { title: "Dev", icon: <Code />, color: "from-blue-500 to-sky-400" },
          { title: "Design", icon: <Palette />, color: "from-indigo-600 to-violet-500" },
          { title: "SEO", icon: <Search />, color: "from-emerald-500 to-teal-400" },
          { title: "Ads", icon: <Megaphone />, color: "from-rose-500 to-orange-400" }
        ].map((s, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="relative overflow-hidden p-4 rounded-2xl bg-slate-50 border border-slate-100 group"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} text-white flex items-center justify-center mb-3 shadow-lg group-hover:rotate-12 transition-transform`}>
              {s.icon}
            </div>
            <h4 className="text-[11px] font-bold text-slate-800 uppercase">{s.title}</h4>
            <div className="mt-2 flex items-center gap-1 text-[9px] font-bold text-sky-600">
              EXPLORE <ExternalLink size={8} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);