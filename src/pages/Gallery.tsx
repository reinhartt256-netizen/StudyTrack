import React from 'react';
import { motion } from 'motion/react';
import { Camera, Image as ImageIcon, Heart } from 'lucide-react';

const GALLERY_IMAGES = [
  { id: 1, url: 'https://images.unsplash.com/photo-1523050335456-c38447d0d156?q=80&w=2070&auto=format&fit=crop', title: 'Modern Library', tag: 'Campus Life' },
  { id: 2, url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop', title: 'Collaborative Study', tag: 'Learning' },
  { id: 3, url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop', title: 'Digital Lecture', tag: 'Classroom' },
  { id: 4, url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop', title: 'Graduation Ceremony', tag: 'Success' },
  { id: 5, url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop', title: 'Science Lab', tag: 'Research' },
  { id: 6, url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop', title: 'Industry Partnership', tag: 'Career' },
];

export default function Gallery() {
  return (
    <div className="pt-32 pb-24 px-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 w-fit mb-6">
              <span className="text-[10px] font-bold uppercase tracking-widest">Our Gallery</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Showcasing <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-700 italic">Growth</span></h1>
            <p className="text-slate-500 text-lg leading-relaxed">
              Visualizing the transformation of education. See how institutions around the world leverage StudyTrack to foster excellence and collaboration.
            </p>
          </motion.div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative rounded-[32px] overflow-hidden bg-white border border-slate-200 aspect-[4/5] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">{item.tag}</span>
                <h3 className="text-white text-2xl font-bold mb-4">{item.title}</h3>
                <div className="flex items-center gap-4">
                   <button className="p-2 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/40 transition-colors">
                      <Heart size={20} />
                   </button>
                   <button className="p-2 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/40 transition-colors">
                      <Camera size={20} />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 p-12 bg-slate-50 rounded-[3rem] text-center border border-slate-100"
        >
          <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ImageIcon size={40} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Showcasing Excellence</h2>
          <p className="text-slate-500 mb-8 max-w-lg mx-auto">Are you an institution using StudyTrack? Submit your gallery photos and be featured on our global showcase.</p>
          <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all">
            Submit Your Photos
          </button>
        </motion.div>
      </div>
    </div>
  );
}
