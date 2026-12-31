
// import work1 from '../../assets/work1.jpg'
// import work2 from '../../assets/work2.jpg'
// import work3 from '../../assets/work3.jpg'
// import work4 from '../../assets/work4.jpg'
// import invoice2 from '../../assets/invoice2.jpg'
// import ticket from '../../assets/ticket.jpg'
// import agency from '../../assets/Agency.jpg'
// import iprescribe from '../../assets/iprescribe.jpg'
// import ProductApi from '../../assets/ProductApi.jpg'
// import therapy from '../../assets/Therapy.png'

// const projects = [
//   {
//     title: 'Food Fusion',
//     category: 'Food & Restaurant',
//     description: 'A food discovery and restaurant experience built with React.',
//     image: work1,
//     demo: 'https://food-lake-nine.vercel.app/',
//     code: 'https://github.com/asenadaniel/Food',
//     tech: ['React', 'JavaScript', 'Tailwind CSS'],
//   },
//   {
//     title: 'NetTrail',
//     category: 'Movie Discovery',
//     description: 'A movie discovery application for exploring films and entertainment content.',
//     image: work2,
//     demo: 'https://neti-asndaniels-projects.vercel.app/',
//     code: 'https://github.com/asenadaniel/Neti',
//     tech: ['React', 'API Integration'],
//   },
//   {
//     title: 'Pizza',
//     category: 'Food & Restaurant',
//     description: 'A modern pizza website with an engaging and responsive interface.',
//     image: work3,
//     demo: 'https://thepizza.vercel.app/',
//     code: 'https://github.com/asenadaniel/thepizza',
//     tech: ['React', 'CSS'],
//   },
//   {
//     title: 'E-commerce Website',
//     category: 'E-commerce',
//     description: 'An online shopping interface with product-focused layouts.',
//     image: work4,
//     demo: 'https://ecommerce-asndaniels-projects.vercel.app/',
//     code: 'https://github.com/asenadaniel/ecommerce',
//     tech: ['React', 'JavaScript'],
//   },
//   {
//     title: 'Invoice Generator',
//     category: 'Productivity Tool',
//     description: 'An application designed to simplify invoice creation and management.',
//     image: invoice2,
//     demo: 'https://invoice-gebnerator.vercel.app/',
//     code: 'https://github.com/asenadaniel/invoiceGebnerator',
//     tech: ['React', 'JavaScript'],
//   },
//   {
//     title: 'Ticket Generator',
//     category: 'Web Application',
//     description: 'A conference ticket generator built with an interactive user interface.',
//     image: ticket,
//     demo: 'https://tidketgenerator.vercel.app/',
//     code: 'https://github.com/asenadaniel/tidketgenerator',
//     tech: ['React', 'JavaScript'],
//   },
//   {
//     title: 'VolumeUp Agency',
//     category: 'Agency Website',
//     description: 'A professional agency website with a clean, responsive design.',
//     image: agency,
//     demo: 'https://volume-up.vercel.app/',
//     code: 'https://github.com/asenadaniel/VolumeUP',
//     tech: ['React', 'Tailwind CSS'],
//   },
//   {
//     title: 'iPrescribe',
//     category: 'Healthcare Platform',
//     description: 'A healthcare-focused web application with a user-friendly interface.',
//     image: iprescribe,
//     demo: 'https://iprescribe-five.vercel.app/',
//     code: 'https://github.com/asenadaniel/iprescribe',
//     tech: ['React', 'JavaScript'],
//   },
//   {
//     title: 'Products API',
//     category: 'Full-Stack Project',
//     description: 'A product application demonstrating frontend and API integration.',
//     image: ProductApi,
//     demo: 'https://products-api-frontend.vercel.app/',
//     code: 'https://github.com/asenadaniel/productsAPIFrontend',
//     apiCode: 'https://github.com/asenadaniel/productsAPI',
//     tech: ['React', 'REST API'],
//   },
// {
//   title: 'Therapy',
//   category: 'Full-Stack Project',
//   description: 'A therapy website featuring service information, engaging UI and content management with Sanity CMS.',
//   image: therapy, 
//   demo: 'https://therapy-seven-gray.vercel.app/',
//   code: 'https://github.com/asenadaniel/therapy',
//   tech: ['Next.js', 'Tailwind CSS', 'Sanity CMS'],
// },
// ]

// function Work() {
//   return (
//     <section
//       id="work"
//       className="w-full min-h-screen bg-[#0a192f] text-gray-300 py-20 px-4 sm:px-6"
//     >
//       <div className="max-w-[1200px] mx-auto">

//         {/* Heading */}
//         <div className="mb-12">
//           <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">
//             Portfolio
//           </p>

//           <h2 className="text-4xl sm:text-5xl font-bold text-white inline-block border-b-4 border-cyan-400 pb-3">
//             My Work
//           </h2>

//           <p className="text-gray-400 mt-6 max-w-2xl leading-relaxed">
//             Here are some of the projects I've worked on, showcasing my
//             experience building responsive, functional and user-friendly
//             web applications.
//           </p>
//         </div>

//         {/* Projects */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

//           {projects.map((project) => (
//             <div
//               key={project.title}
//               className="group bg-[#112240] rounded-xl overflow-hidden border border-slate-700/50 hover:border-cyan-400/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/20"
//             >

//               {/* Image */}
//               <div className="relative overflow-hidden h-56 bg-[#0a192f]">
//                 <img
//                   src={project.image}
//                   alt={`${project.title} project preview`}
//                   loading="lazy"
//                   className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
//                 />

//                 <span className="absolute top-4 left-4 bg-[#0a192f]/90 text-cyan-400 text-xs font-semibold px-3 py-1.5 rounded-full">
//                   {project.category}
//                 </span>
//               </div>

//               {/* Details */}
//               <div className="p-6 flex flex-col min-h-[260px]">

//                 <div>
//                   <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
//                     {project.title}
//                   </h3>

//                   <p className="text-gray-400 text-sm leading-relaxed mt-3">
//                     {project.description}
//                   </p>
//                 </div>

//                 {/* Technologies */}
//                 <div className="flex flex-wrap gap-2 mt-5">
//                   {project.tech.map((technology) => (
//                     <span
//                       key={technology}
//                       className="text-xs text-cyan-300 bg-cyan-400/10 px-3 py-1.5 rounded-md"
//                     >
//                       {technology}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Links */}
//                 <div className="flex gap-3 mt-auto pt-6">
//                   <a
//                     href={project.demo}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex-1 text-center bg-cyan-500 hover:bg-cyan-400 text-[#0a192f] font-semibold px-3 py-2.5 rounded-lg transition-colors duration-300"
//                   >
//                     Live Demo ↗
//                   </a>

//                   <a
//                     href={project.code}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex-1 text-center border border-gray-500 hover:border-cyan-400 hover:text-cyan-400 font-semibold px-3 py-2.5 rounded-lg transition-colors duration-300"
//                   >
//                     Source Code
//                   </a>
//                 </div>

//                 {project.apiCode && (
//                   <a
//                     href={project.apiCode}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-center text-sm text-gray-400 hover:text-cyan-400 mt-3 transition-colors"
//                   >
//                     API Source Code ↗
//                   </a>
//                 )}

//               </div>
//             </div>
//           ))}

//         </div>

//         {/* More Projects */}
//         <div className="text-center mt-16 py-10 border-t border-slate-700">
//           <p className="text-xl font-semibold text-white">
//             More projects coming soon.
//           </p>

//           <p className="text-gray-400 mt-2 text-sm">
//             Always learning, building and improving.
//           </p>
//         </div>

//       </div>
//     </section>
//   )
// }

// export default Work
import { useState } from 'react'

import work1 from '../../assets/work1.jpg'
import work2 from '../../assets/work2.jpg'
import work3 from '../../assets/work3.jpg'
import work4 from '../../assets/work4.jpg'
import invoice2 from '../../assets/invoice2.jpg'
import ticket from '../../assets/ticket.jpg'
import agency from '../../assets/Agency.jpg'
import iprescribe from '../../assets/iprescribe.jpg'
import ProductApi from '../../assets/ProductApi.jpg'
import therapy from '../../assets/Therapy.png'

const projects = [
  {
    title: 'Therapy',
    category: 'Full-Stack Project',
    description: 'A therapy website featuring service information, engaging UI and content management with Sanity CMS.',
    image: therapy,
    demo: 'https://therapy-seven-gray.vercel.app/',
    code: 'https://github.com/asenadaniel/therapy',
    tech: ['Next.js', 'Tailwind CSS', 'Sanity CMS'],
  },
  {
    title: 'Products API',
    category: 'Full-Stack Project',
    description: 'A product application demonstrating frontend and API integration.',
    image: ProductApi,
    demo: 'https://products-api-frontend.vercel.app/',
    code: 'https://github.com/asenadaniel/productsAPIFrontend',
    apiCode: 'https://github.com/asenadaniel/productsAPI',
    tech: ['React', 'Node.js', 'Express.js'],
  },
  {
    title: 'iPrescribe',
    category: 'Healthcare Platform',
    description: 'A healthcare-focused web application with a user-friendly interface.',
    image: iprescribe,
    demo: 'https://iprescribe-five.vercel.app/',
    code: 'https://github.com/asenadaniel/iprescribe',
    tech: ['React', 'Material-UI'],
  },
  {
    title: 'VolumeUp Agency',
    category: 'Agency Website',
    description: 'A professional agency website with a clean, responsive design.',
    image: agency,
    demo: 'https://volume-up.vercel.app/',
    code: 'https://github.com/asenadaniel/VolumeUP',
    tech: ['React','Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Ticket Generator',
    category: 'Web Application',
    description: 'A conference ticket generator built with an interactive user interface.',
    image: ticket,
    demo: 'https://tidketgenerator.vercel.app/',
    code: 'https://github.com/asenadaniel/tidketgenerator',
    tech: ['React', 'Tailwind CSS'],
  },
  {
    title: 'Food Fusion',
    category: 'Food & Restaurant',
    description: 'A food discovery and restaurant experience built with React.',
    image: work1,
    demo: 'https://food-lake-nine.vercel.app/',
    code: 'https://github.com/asenadaniel/Food',
    tech: ['React', , 'Tailwind CSS'],
  },
  {
    title: 'NetTrail',
    category: 'Movie Discovery',
    description: 'A movie discovery application for exploring films and entertainment content.',
    image: work2,
    demo: 'https://neti-asndaniels-projects.vercel.app/',
    code: 'https://github.com/asenadaniel/Neti',
    tech: ['React', 'API Integration'],
  },
  {
    title: 'Pizza',
    category: 'Food & Restaurant',
    description: 'A modern pizza website with an engaging and responsive interface.',
    image: work3,
    demo: 'https://thepizza.vercel.app/',
    code: 'https://github.com/asenadaniel/thepizza',
    tech: ['React', 'Tailwind CSS'],
  },
  {
    title: 'E-commerce Website',
    category: 'E-commerce',
    description: 'An online shopping interface with product-focused layouts.',
    image: work4,
    demo: 'https://ecommerce-asndaniels-projects.vercel.app/',
    code: 'https://github.com/asenadaniel/ecommerce',
    tech: ['React', 'Tailwind CSS', 'Firebase'],
  },
  {
    title: 'Invoice Generator',
    category: 'Productivity Tool',
    description: 'An application designed to simplify invoice creation and management.',
    image: invoice2,
    demo: 'https://invoice-gebnerator.vercel.app/',
    code: 'https://github.com/asenadaniel/invoiceGebnerator',
    tech: ['React', 'Tailwind CSS'],
  },

]

function Work() {
  const [visibleProjects, setVisibleProjects] = useState(6)

  const loadMore = () => {
    setVisibleProjects((prev) => Math.min(prev + 3, projects.length))
  }

  return (
    <section
      id="work"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300 py-20 px-4 sm:px-6"
    >
      <div className="max-w-[1200px] mx-auto">

        {/* Heading */}
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">
            Portfolio
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-white inline-block border-b-4 border-cyan-400 pb-3">
            My Work
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl leading-relaxed">
            Here are some of the projects I've worked on, showcasing my
            experience building responsive, functional and user-friendly
            web applications.
          </p>
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.slice(0, visibleProjects).map((project) => (
            <div
              key={project.title}
              className="group bg-[#112240] rounded-xl overflow-hidden border border-slate-700/50 hover:border-cyan-400/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/20"
            >

              {/* Image */}
              <div className="relative overflow-hidden h-56 bg-[#0a192f]">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 "
                />

                <span className="absolute top-4 left-4 bg-[#0a192f]/90 text-cyan-400 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {project.category}
                </span>
              </div>

              {/* Details */}
              <div className="p-6 flex flex-col min-h-[260px]">

                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mt-3">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="text-xs text-cyan-300 bg-cyan-400/10 px-3 py-1.5 rounded-md"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto pt-6">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-cyan-500 hover:bg-cyan-400 text-[#0a192f] font-semibold px-3 py-2.5 rounded-lg transition-colors duration-300"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center border border-gray-500 hover:border-cyan-400 hover:text-cyan-400 font-semibold px-3 py-2.5 rounded-lg transition-colors duration-300"
                  >
                    Source Code
                  </a>
                </div>

                {project.apiCode && (
                  <a
                    href={project.apiCode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center text-sm text-gray-400 hover:text-cyan-400 mt-3 transition-colors"
                  >
                    API Source Code ↗
                  </a>
                )}

              </div>
            </div>
          ))}

        </div>

        {/* Load More */}
        {visibleProjects < projects.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={loadMore}
              className="px-8 py-3 border border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400 hover:text-[#0a192f] transition-all duration-300"
            >
              Load More Projects ↓
            </button>
          </div>
        )}

        {/* More Projects */}
        <div className="text-center mt-16 py-10 border-t border-slate-700">
          <p className="text-xl font-semibold text-white">
            More projects coming soon.
          </p>

          <p className="text-gray-400 mt-2 text-sm">
            Always learning, building and improving.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Work