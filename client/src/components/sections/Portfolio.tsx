import { motion } from "framer-motion";
import { reveal, staggerContainer } from "@/lib/animations";
import project1 from "@assets/generated_images/minimalist_laptop_website_mockup.png";
import project2 from "@assets/generated_images/minimalist_mobile_app_mockup.png";
import project3 from "@assets/generated_images/minimalist_branding_identity_mockup.png";

// Duplicating projects to fill the grid as requested (6-9 items)
const portfolioItems = [
  { image: project1, title: "Architecture Studio", category: "Website" },
  { image: project2, title: "Finance App", category: "App Design" },
  { image: project3, title: "Mono Brand", category: "Identity" },
  { image: project2, title: "Wellness Tracker", category: "App Design" },
  { image: project1, title: "Interior Decor", category: "Website" },
  { image: project3, title: "Tech Startup", category: "Identity" },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-sm font-semibold tracking-widest text-gray-400 uppercase mb-3 block">
            Portfólio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            Trabalhos Recentes
          </h2>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
              }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-xl bg-gray-100 aspect-[4/3] mb-5 relative">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors z-10" />
                <motion.img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-black group-hover:text-gray-600 transition-colors">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <a href="#" className="inline-block text-sm font-semibold text-black border-b border-black pb-1 hover:opacity-70 transition-opacity">
            Ver todos os projetos
          </a>
        </div>
      </div>
    </section>
  );
}
