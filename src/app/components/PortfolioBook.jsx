"use client";
import React, { useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  ChevronRight, ChevronLeft, Code, Palette, 
  Megaphone, Search, GraduationCap, Briefcase,
  Facebook, Twitter, Instagram, Linkedin, ExternalLink,
  Github,
  Recycle,
  X,
  FileScan,
  Blocks,
  BicepsFlexed,
  MonitorCloud
} from 'lucide-react';
import amda from "../../../public/amda.png";
import promoquity from "../../../public/promoquity.png";
import omsok from "../../../public/omsok.png";
import dudhkoshihydro from "../../../public/dudhkoshihydro.png";
import puwakhola from "../../../public/puwakhola.png";
import gg from "../../../public/gg.png";
import clg from "../../../public/clg.png";
import wrld from "../../../public/wrld.png";
import ggt from "../../../public/ggt.png";
import aayus from "../../../public/aayus.png";
import aayuma from "../../../public/aayuma.png";

import profile from '../../../public/pro.jpeg';
import Link from 'next/link';
// --- Reusable Navigation Button Component ---
const NavBtn = ({ direction, onClick }) => (
  <button 
    onClick={(e) => { e.stopPropagation(); onClick(); }}
    className="p-2 rounded-full bg-sky-100 text-sky-600 hover:bg-sky-600 hover:text-white transition-all shadow-sm z-50 group"
  >
    {direction === 'next' ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
  </button>
);



const PortfolioBook = () => {
  const SERVICE_DETAILS = {
  "Full Stack Development": {
    icon: <Code size={40} className="text-blue-500" />,
    desc: "End-to-end web solutions using modern stacks like React, Next.js, and Node.js. Focused on scalability and clean code.",
    features: ["Custom Web Apps", "API Integration", "Database Design"],
    color: "bg-blue-50"
  },
  "Design": {
    icon: <Palette size={40} className="text-purple-500" />,
    desc: "Crafting beautiful, user-centric interfaces. I transform complex ideas into intuitive and attractive digital designs.",
    features: ["UI/UX Design", "Wireframing", "Brand Identity"],
    color: "bg-purple-50"
  },
  "Re-Build Your Websites": {
    icon: <Recycle size={40} className="text-orange-500" />,
    desc: "Modernizing legacy websites with faster performance, responsive layouts, and updated SEO-friendly architecture.",
    features: ["Performance Optimization", "Mobile Responsiveness", "Tech Migration"],
    color: "bg-orange-50"
  },
  "SEO": {
    icon: <Search size={40} className="text-emerald-500" />,
    desc: "Boosting your search engine visibility through technical SEO, keyword optimization, and high-performance site structure.",
    features: ["On-Page SEO", "Technical Audits", "Speed Optimization"],
    color: "bg-emerald-50"
  },
  "API Integration": {
    icon: <FileScan size={40} className="text-green-500" />,
    desc: "Integrating third-party APIs to expand the functionality of your website or application. APIs can provide access to data, services, or functionality from other applications, allowing you to build more powerful and feature-rich solutions.",
    features: ["On-Page Integration", "Technical ", "Speed Optimization"],
    color: "bg-purple-50"
  },
  "API Development": {
    icon: <Blocks size={40} className="text-yellow-500" />,
    desc: "Developing RESTful APIs using Node.js, Express, and MySQL/MongoDB to store and manage data. Building scalable and secure APIs with robust database connections to power web and mobile applications.",
    features: ["API Development", "Technical ", "Speed Optimization"],
    color: "bg-blue-50"
  },
};


  const bookRef = useRef();
  const [activeService, setActiveService] = useState(null);
  
  // ADD THIS: Detect mobile state
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize(); // Check on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="h-screen w-full bg-[#0f172a] flex items-center justify-center overflow-hidden p-2 sm:p-4">
      <div className="w-full lg:w-[80%] max-w-6xl h-[90vh] lg:h-[80vh] flex items-center justify-center">

            <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setActiveService(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden z-10"
            >
              <button 
                onClick={() => setActiveService(null)}
                className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={20} className="text-slate-400 cursor-pointer" />
              </button>

              <div className={`p-8 ${SERVICE_DETAILS[activeService]?.color} flex flex-col items-center text-center`}>
                <div className="p-4 bg-white rounded-2xl shadow-sm mb-4">
                  {SERVICE_DETAILS[activeService]?.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800">{activeService}</h3>
              </div>

              <div className="p-8">
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {SERVICE_DETAILS[activeService]?.desc}
                </p>
                <div className="space-y-3">
                  {SERVICE_DETAILS[activeService]?.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-500" /> {f}
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setActiveService(null)}
                  className="w-full mt-8 py-3 cursor-pointer bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-sky-600 transition-colors"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
          
        
        <HTMLFlipBook 
          width={isMobile ? 350 : 550} // Adjust width for mobile
          height={isMobile ? 550 : 750} // Adjust height for mobile
          size="stretch" 
          minWidth={280}
          maxWidth={1000}
          minHeight={450}
          maxHeight={1533}
          maxShadowOpacity={0.5}
          showCover={isMobile}      // TRUE for mobile to show single pages correctly
          usePortrait={isMobile}    // TRUE for mobile to force single page view
          className="shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          ref={bookRef}
          flippingTime={800}
          // Add these for better mobile feel
          mobileScrollSupport={true}
          clickEventForward={true}
        >
            {/* PAGE 1: PROFILE */}
          <div className="bg-white h-full relative overflow-hidden book-spine-left">
             <div className="h-full flex flex-col justify-between p-8 sm:p-12">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  whileInView={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 p-1 shadow-2xl rotate-3">
                    <div className="w-full h-full bg-white rounded-xl overflow-hidden">
                      <img src={profile.src} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <h1 className="mt-8 text-3xl font-black text-slate-800 tracking-tight uppercase">Dharmendra</h1>
                  <p className="text-sky-500 font-bold tracking-widest text-sm mb-4">WEB DEVELOPER</p>
                  <div className="flex gap-3 mb-6">
                    <Link href="https://www.facebook.com/profile.php?id=61555198412471" target="_blank" rel="noopener noreferrer"> <Facebook size={18} className="text-slate-400 hover:text-sky-500 cursor-pointer" /></Link>
                    <Link href="https://www.linkedin.com/in/dharmendra-thakur-ba05a5378/" target="_blank" rel="noopener noreferrer">                     <Linkedin size={18} className="text-slate-400 hover:text-sky-500 cursor-pointer" />
</Link>
                    <Link href="https://github.com/DharmendraWD" target="_blank" rel="noopener noreferrer"> <Github size={18} className="text-slate-400 hover:text-sky-500 cursor-pointer" /></Link>
                    

                  </div>
                  <p className="text-slate-500 text-sm text-start mb-4 leading-relaxed max-w-xs">
                    I’m a web developer specializing in building scalable, high-performance websites for clients across different industries. My focus is on creating reliable solutions that can grow alongside a business as its needs evolve. 
                  </p>

                </motion.div>
                {/* <div className="flex justify-end"><NavBtn direction="next" onClick={() => bookRef.current.pageFlip().flipNext()} /></div> */}
             </div>
          </div>

          {/* PAGE 2: WORK EXPERIENCE */}
          <div className="bg-white h-full relative border-l border-slate-100 book-spine-right">
            <div className="h-full flex flex-col justify-between p-8 sm:p-12">
               <div>
                  <div className="flex items-center gap-2 mb-8">
                    <Briefcase className="text-sky-500" size={24} />
                    <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tighter">Experience</h2>
                  </div>
                  <div className="space-y-8 border-l-2 border-slate-100 ml-2">
                    {[
                      { title: "Full Stack Web Developer", year: "2024-Pres", color: "bg-blue-500", Link:"https://www.aayusofttech.com.np/", com:"Aayu Softtech" },
                      { title: "Frontend Developer", year: "2021-2024", color: "bg-indigo-500", Link:"https://www.globaltechnepal.com/", com:"GlobalTech Nepal" },
                      { title: "Frontend Intern", year: "2020-2021", color: "bg-emerald-500", Link:"https://www.globaltechnepal.com/", com:"GlobalTech Nepal"  }
                    ].map((item, i) => (
                      <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} key={i} className="relative pl-6">
                        <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full ${item.color} border-4 border-white shadow-sm`} />
                        <p className="text-[10px] font-bold text-sky-500 tracking-widest uppercase">{item.year}</p>
                        <h4 className="font-bold text-slate-800">{item.title}</h4>
                       <Link href={item.Link} target="_blank" rel="noopener noreferrer"> <p className="text-sm text-blue-500">{item.com}</p></Link>
                      </motion.div>
                    ))}
                  </div>
               </div>
               <div className="flex justify-end items-center">
                  
                  <span className="text-xs font-bold text-slate-500">Click On Page to Turn Book Pages</span>
                 
               </div>
            </div>
          </div>

          {/* PAGE 3: EDUCATION */}
          <div className="bg-white h-full relative book-spine-left">
            <div className="h-full flex flex-col justify-between p-8 sm:p-12">
               <div>
                  <div className="flex items-center gap-2 mb-8">
                    <GraduationCap className="text-sky-500" size={24} />
                    <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tighter">Education</h2>
                  </div>
                  <div className="space-y-8 border-l-2 border-slate-100 ml-2">
                    {[
                      { degree: "BS Computer Science", year: "2023-Present", icon: "🎓", name:"Lumbini Academy College", linkk:"https://laf.edu.np/"  },
                      { degree: "Intermediate", year: "2020-2022", icon: "📜", name:"Makwanpur Multiple Campus Hetauda", linkk:"https://mmchetauda.edu.np" },
                      { degree: "College School", year: "2018-2020", icon: "🏫", name:"Beni Bhola Model Sec. School", linkk:"https://www.facebook.com/BeniBhola"}
                    ].map((edu, i) => (
                      <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} key={i} className="relative pl-6 group">
                         <div className="absolute -left-3 top-0 w-6 h-6 bg-white border-2 border-sky-500 rounded-full flex items-center justify-center text-[10px] group-hover:bg-sky-500 group-hover:text-white transition-colors">{edu.icon}</div>
                         <p className="text-[10px] font-bold text-sky-500 uppercase">{edu.year}</p>
                         <h4 className="font-bold text-slate-800">{edu.degree}</h4>
                         <Link href={edu.linkk} target="_blank" rel="noopener noreferrer"> <p className="text-sm text-blue-500">{edu.name}</p></Link>
                      </motion.div>
                    ))}
                  </div>
               </div>
               {/* <div className="flex justify-between items-center">
                  <NavBtn direction="prev" onClick={() => bookRef.current.pageFlip().flipPrev()} />
                  <span className="text-xs font-bold text-slate-300">PAGE 02</span>
                  <NavBtn direction="next" onClick={() => bookRef.current.pageFlip().flipNext()} />
               </div> */}
            </div>
          </div>

          {/* PAGE 4: SERVICES */}  
          <div className="bg-white h-full relative border-l border-slate-100 book-spine-right">
            <div className="h-full flex flex-col justify-between p-8 sm:p-12">
              <div className='overflow-scroll custom-scroll'>
                <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tighter mb-8 flex gap-2"
                
                >
                  <MonitorCloud className="text-sky-500" size={24} />
                  My Services</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { t: "Full Stack Development", i: <Code size={20}/>, c: "text-blue-500", bg: "bg-blue-50" },
                    { t: "Design", i: <Palette size={20}/>, c: "text-purple-500", bg: "bg-purple-50" },
                    { t: "Re-Build Your Websites", i: <Recycle size={20}/>, c: "text-orange-500", bg: "bg-orange-50" },
                    { t: "SEO", i: <Search size={20}/>, c: "text-emerald-500", bg: "bg-emerald-50" },
                    { t: "API Integration", i: <FileScan size={20}/>, c: "text-cyan-500", bg: "bg-emerald-50" },
                    { t: "API Development", i: <Blocks  size={20}/>, c: "text-yellow-500", bg: "bg-green-50" },
                  ].map((s, idx) => (
                    <motion.div key={idx} whileHover={{ y: -4 }} className="p-4 rounded-2xl border border-slate-100 flex flex-col items-center text-center shadow-sm bg-white">
                      <div className={`p-3 rounded-xl ${s.bg} ${s.c} mb-3`}>{s.i}</div>
                      <h4 className="text-[10px] font-bold text-slate-700 uppercase leading-tight h-8 flex items-center">{s.t}</h4>
                      <button 
                        onClick={() => setActiveService(s.t)} 
                        className="mt-3 text-[9px] font-bold bg-sky-500 text-white px-3 py-1 cursor-pointer rounded-full flex items-center gap-1 hover:bg-sky-600 transition-colors"
                      >
                        Read <ExternalLink size={8}/>
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
              {/* Nav Buttons... */}
                {/* <div className="flex justify-between items-center">
                  <NavBtn direction="prev" onClick={() => bookRef.current.pageFlip().flipPrev()} />
                  <span className="text-xs font-bold text-slate-300">PAGE 02</span>
                  <NavBtn direction="next" onClick={() => bookRef.current.pageFlip().flipNext()} />
               </div> */}
            </div>
          </div>

          {/* PAGE 5: MY SKILLS (Left Side) */}
{/* PAGE 5: MY SKILLS */}
<div className="bg-white h-full relative overflow-hidden book-spine-left">
  <div className="h-full flex flex-col justify-between p-8 sm:p-12">
    <div className='overflow-scroll custom-scroll'>
      <div className="flex items-center gap-2 mb-8">
        <Blocks className="text-sky-500" size={24} />
        <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tighter">My Technical Skills</h2>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { name: "React / Next.js", level: "Advanced", icon: <Code className="text-blue-500" size={18}/> },
          { name: "Node / Express", level: "Intermediate", icon: <Blocks className="text-green-500" size={18}/> },
          { name: "Tailwind CSS", level: "Expert", icon: <Palette className="text-cyan-500" size={18}/> },
          { name: "Database (SQL/NoSQL)", level: "Advanced", icon: <Search className="text-orange-500" size={18}/> },
          { name: "Git / GitHub", level: "Expert", icon: <Github className="text-slate-700" size={18}/> },
          { name: "API Development", level: "Advanced", icon: <FileScan className="text-purple-500" size={18}/> },
        ].map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-4 rounded-xl border border-slate-50 shadow-[0_10px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_15px_30px_rgba(14,165,233,0.15)] transition-all flex flex-col items-center text-center group"
          >
            <div className="mb-3 p-3 bg-slate-50 rounded-lg group-hover:bg-sky-50 transition-colors">
              {skill.icon}
            </div>
            <h4 className="text-[11px] font-bold text-slate-800 uppercase mb-1">
              {skill.name}
            </h4>
            <div className="text-[9px] font-medium text-sky-500 bg-sky-50 px-2 py-0.5 rounded-full">
              {skill.level}
            </div>
          </motion.div>
        ))}
      </div>
    </div>

    {/* Footer Navigation */}
    {/* <div className="flex justify-between items-center">
      <NavBtn direction="prev" onClick={() => bookRef.current.pageFlip().flipPrev()} />
      <span className="text-xs font-bold text-slate-300">PAGE 05</span>
      <NavBtn direction="next" onClick={() => bookRef.current.pageFlip().flipNext()} />
    </div> */}
  </div>
</div>

{/* PAGE 6: FEATURED PROJECTS (Right Side) */}
<div className="bg-white h-full relative border-l border-slate-100 book-spine-right">
  <div className="h-full flex flex-col justify-between p-8 sm:p-12">
    <div className='overflow-scroll custom-scroll'>
      <h2 className="text-xl flex gap-2 font-bold text-slate-800 uppercase tracking-tighter mb-8">
        <BicepsFlexed className='text-yellow-500'/>
        Latest Work</h2>
      <div className="space-y-4">
        {[
          { name: "AMDA Nepal", link:"https://www.amda.org.np", img:amda},
          { name: "OMSOK", link:"https://omsok.com/", img:omsok},
          { name: "Gargdental", link:"https://dentalnepal.com/", img:gg},
          { name: "Promoquity", link:"https://www.promoquity.com.np", img:promoquity},
          { name: "World Atlas", link:"https://worldatlasdharmendra.netlify.app/", img:wrld},
          { name: "Aayu Softtech", link:"https://aayusofttech.com.np/", img:aayus},
          { name: "Find Github User", link:"https://dharmendrawd.github.io/FetchInfoGithub/", img:ggt},
          { name: "College Website", link:"https://dharmendrawd.github.io/college-website", img:clg},
          { name: "Puwakhola ", link:"https://puwakholaonehydro.com.np/", img:puwakhola},
          { name: "Dudhkoshy Hydro", link:"https://dudhkoshihydro.com.np/", img:dudhkoshihydro},
          { name: "Aayumalun", link:"https://aayumalunhydro.com.np/", img:aayuma},
        ].map((proj, id) => (
          <div key={id} className="group relative rounded-xl overflow-hidden bg-slate-100 aspect-video">
            <div>
              <img src={proj.img.src} alt={proj.name} className="w-full min-h-[270px] object-cover" />
            </div>
            <div className="absolute inset-0 bg-sky-600/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4">
             
              <ExternalLink size={16} />See
            </div>
            <Link href={proj.link} target="_blank" rel="noopener noreferrer" className="w-full absolute inset-0 h-full flex items-center justify-center text-slate-300">
           
            </Link>
            <h1 className='absolute left-0 top-0 px-4 py-1 hover:text-cyan-500  text-[white] bg-[maroon]'>{proj.name}</h1>
          </div>
        ))}
      </div>
    </div>

      {/* <div className="flex justify-between items-center">
                  <NavBtn direction="prev" onClick={() => bookRef.current.pageFlip().flipPrev()} />
                  <span className="text-xs font-bold text-slate-300">PAGE 06</span>
                  <NavBtn direction="next" onClick={() => bookRef.current.pageFlip().flipNext()} />
               </div> */}
  </div>
</div>

{/* PAGE 7: CLIENTS TESTIMONIALS  */}
<div className="bg-white h-full relative border-l border-slate-100 book-spine-right custom-scroll" data-density="soft">
  {/* Add a wrapper that prevents the scrollbar from eating the 'grab' event */}
  <div className="h-full flex flex-col p-8 sm:p-10 pointer-events-none custom-scroll">
    
    {/* Only this inner div should have pointer-events-auto */}
    <div className="overflow-y-auto custom-scroll flex-grow pointer-events-auto pr-2">
      <div className="flex items-center gap-2 mb-6">
        <Megaphone className="text-sky-500" size={22} />
        <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tighter">Client Feedback</h2>
      </div>

      {/* Testimonial Card */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="relative bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm mb-10"
      >
        <p className="text-[11px] italic text-slate-600 leading-relaxed mb-4">
        
                            "The project was completed to a very high standard, with attention to detail and creative solutions evident throughout.
                            I was thoroughly impressed with the outcome and would have no hesitation in recommending this service to others."
                        
        </p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sky-100 overflow-hidden">
            <img src={"https://dharmendrawd.github.io/portfolio/assets/img/testimonial1.png"} alt="Sanjay" className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">Sanjay Rauniyar</h4>
            <Link href="https://www.globaltechnepal.com/" target="_blank" className="text-[10px] text-sky-500 uppercase">CEO, Globaltech</Link>
          </div>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="relative bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm mb-10"
      >
        <p className="text-[11px] italic text-slate-600 leading-relaxed mb-4">
         
                           " The project exceeded my expectations in every way.
                            The attention to detail and creative approach really impressed me, and I would highly recommend this service to others. The project was completed to a very high standard, with attention to detail and creative."
                        
        </p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sky-100 overflow-hidden">
            <img src={"https://dharmendrawd.github.io/portfolio/assets/img/testimonial3.png"} alt="Sanjay" className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">Rambabu Deo</h4>
            <Link href="https://www.amda.org.np/" target="_blank" className="text-[10px] text-sky-500 uppercase">Member Of AMDA Association</Link>
          </div>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="relative bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm mb-10"
      >
        <p className="text-[11px] italic text-slate-600 leading-relaxed mb-4">
         
                           "
                            The project was completed to a very high standard, with attention to detail and creative solutions evident throughout.
                            I was thoroughly impressed with the outcome and would have no hesitation in recommending this service to others.
                        "
                        
        </p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sky-100 overflow-hidden">
            <img src={"https://dharmendrawd.github.io/portfolio/assets/img/testimonial3.png"} alt="Sanjay" className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">Kiran Thakur</h4>
            <Link href="https://www.aayusofttech.com.no" target="_blank" className="text-[10px] text-sky-500 uppercase">Founder of Aayu Softtech</Link>
          </div>
        </div>
      </motion.div>

    </div>

    {/* Nav Buttons Footer */}
      {/* <div className="flex justify-between items-center">
                  <NavBtn direction="prev" onClick={() => bookRef.current.pageFlip().flipPrev()} />
                  <span className="text-xs font-bold text-slate-300">PAGE 07</span>
                  <NavBtn direction="next" onClick={() => bookRef.current.pageFlip().flipNext()} />
               </div> */}
  </div>
</div>

{/* PAGE 8: CONTACT / BACK COVER (Right side - REQUIRED FOR ANIMATION) */}
  <div className="bg-slate-50 h-full relative border-l border-slate-100 book-spine-right">
    <div className="h-full flex flex-col items-center justify-center p-12 text-center">
       <div className="w-20 h-20 bg-sky-500 rounded-full flex items-center justify-center text-white mb-6 shadow-lg shadow-sky-200">
          <Briefcase size={32} />
       </div>
       <h2 className="text-2xl font-black text-slate-800 uppercase mb-2">Let's Work Together</h2>
       <p className="text-slate-500 text-sm mb-8">Ready to start your next project?</p>

    <Link href="https://wa.me/917000000000" target="_blank" rel="noopener noreferrer" className='px-8 py-3 bg-slate-900 text-white rounded-full font-bold hover:bg-sky-600 transition-all'> Contact Him </Link>

       <div className="absolute bottom-10 text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em]">
          The End
       </div>
     <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-50 pointer-events-auto">
      <NavBtn direction="prev" onClick={() => bookRef.current.pageFlip().flipPrev()} />
      <span className="text-xs font-bold text-slate-300">PAGE 08</span>
    </div>
    </div>
    </div>
        </HTMLFlipBook>
      </div>
    </div>
  );
};
export default PortfolioBook;
