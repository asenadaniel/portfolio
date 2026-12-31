// import work1 from '../../assets/work1.jpg'
// import work2 from '../../assets/work2.jpg'
// import work3 from '../../assets/work3.jpg'
// import work4 from '../../assets/work4.jpg'
// import invoice2 from '../../assets/invoice2.jpg'
// import ticket from '../../assets/ticket.jpg'
// import agency from '../../assets/Agency.jpg'
// import iprescribe from '../../assets/iprescribe.jpg'
// import ProductApi from '../../assets/ProductApi.jpg'

// function Work() {
//   return (
//     <div className='  bg-[#0a192f] w-full md:h-screen text-gray-300 md:py-[570px] ' id='work' >

//       <div className=' max-w-[1000px] mx-auto p-4 flex flex-col justify-center w-full h-full px-9 ' >
//         <div className=' pb-8'>
//           <p className=' text-4xl font-bold border-b-4  inline border-black '>Work</p>
//           <p className=' py-7'>Check Out some of my recent React work</p>
//         </div>

//         <div className='  grid sm:grid-cols-2 md:grid-cols-3 gap-8'>
//           <div className='   group container flex justify-center flex-col items-center gap-5 mx-auto'>
//             <h1 className=' text-xl font-bold'>Food Fusion</h1>
//             <img src={work1} alt="" className=' ' />
//             <div className=' flex gap-5  '>
//               <a href="https://food-lake-nine.vercel.app/">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>
//                   Demo
//                 </button>
//               </a>
//               <a href="https://github.com/asenadaniel/Food">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>Code</button>
//               </a>
//             </div>
//           </div>

//           <div className='   group container flex justify-center flex-col items-center gap-5 mx-auto'>
//             <h1 className=' text-xl font-bold'>NetTrail</h1>
//             <img src={work2} alt="" className='w-[95%]' />
//             <div className=' flex gap-5  '>
//               <a href="https://neti-asndaniels-projects.vercel.app/">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>
//                   Demo
//                 </button>
//               </a>
//               <a href="https://github.com/asenadaniel/Neti">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>Code</button>
//               </a>
//             </div>
//           </div>

//           <div className=' group container flex justify-center flex-col items-center mx-auto gap-5'>
//             <h1 className=' text-xl font-bold'>Pizza</h1>
//             <img src={work3} alt="" className=' h-[276px] object-cover' />
//             <div className=' flex gap-5   '>
//               <a href="https://thepizza.vercel.app/">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>
//                   Demo
//                 </button>
//               </a>
//               <a href="https://github.com/asenadaniel/thepizza">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>Code</button>
//               </a>
//             </div>
//           </div>

//           <div className='  group container flex justify-center flex-col items-center mx-auto gap-5'>
//             <h1 className=' text-xl font-bold'>Ecommerce site</h1>
//             <img src={work4} alt="" className=' h-[276] object-contain ' />
//             <div className=' flex gap-5   '>
//               <a href="https://ecommerce-asndaniels-projects.vercel.app/">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>
//                   Demo
//                 </button>
//               </a>
//               <a href="https://github.com/asenadaniel/ecommerce">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>code</button>
//               </a>
//             </div>
//           </div>
//           <div className='  group container flex justify-center flex-col items-center mx-auto gap-5'>
//             <h1 className=' text-xl font-bold'>InvoiceGebnerator</h1>
//             <img src={invoice2} alt="" className=' h-[276] w-[250px] object-contain' />
//             <div className=' flex gap-5   '>
//               <a href="https://invoice-gebnerator.vercel.app/">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>
//                   Demo
//                 </button>
//               </a>
//               <a href="https://github.com/asenadaniel/invoiceGebnerator">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>code</button>
//               </a>
//             </div>
//           </div>
//           <div className='  group container flex justify-center flex-col items-center mx-auto gap-5'>
//             <h1 className=' text-xl font-bold'>Ticket Generator</h1>
//             <img src={ticket} alt="" className=' h-[276] w-[250px] object-contain' />
//             <div className=' flex gap-5   '>
//               <a href="https://tidketgenerator.vercel.app/">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>
//                   Demo
//                 </button>
//               </a>
//               <a href="https://github.com/asenadaniel/tidketgenerator">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>code</button>
//               </a>
//             </div>
//           </div>
//           <div className='  group container flex justify-center flex-col items-center mx-auto gap-5'>
//             <h1 className=' text-xl font-bold'>VolumeUp Agency site</h1>
//             <img src={agency} alt="" className=' h-[276] w-[250px] object-contain' />
//             <div className=' flex gap-5   '>
//               <a href="https://volume-up.vercel.app/">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>
//                   Demo.
//                 </button>
//               </a>
//               <a href="https://github.com/asenadaniel/VolumeUP">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>code</button>
//               </a>
//             </div>
//           </div>
//           <div className='  group container flex justify-center flex-col items-center mx-auto gap-5'>
//             <h1 className=' text-xl font-bold'>Iprescribe</h1>
//             <img src={iprescribe} alt="" className=' h-[276] w-[250px] object-contain' />
//             <div className=' flex gap-5   '>
//               <a href="https://iprescribe-five.vercel.app/">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>
//                   Demo
//                 </button>
//               </a>
//               <a href="https://github.com/asenadaniel/iprescribe">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>code</button>
//               </a>
//             </div>
//           </div>
//           <div className='  group container flex justify-center flex-col items-center mx-auto gap-5'>
//             <h1 className=' text-xl font-bold'>ProductAPI</h1>
//             <img src={ProductApi} alt="" className=' h-[276] w-[250px] object-contain' />
//             <div className=' flex gap-5 flex-col flex-wrap  '>
//               <a href="https://products-api-frontend.vercel.app/">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>
//                   Demo
//                 </button>
//               </a>
//               <a href="https://github.com/asenadaniel/productsAPIFrontend">
//                 <button className=' bg-slate-600 px-6 py-3 rounded-lg'>Frontend Code</button>
              
//               </a>
//                 <a href="https://github.com/asenadaniel/productsAPIFrontend">
//                   <button className=' bg-slate-600 px-6 py-3 rounded-lg'>API Code</button>
                
//                 </a>
//             </div>
//           </div>

//           <p className=' text-center flex justify-center items-center text-xl font-bold '>More Coming Soon.....</p>
//         </div>
//       </div>
//     </div>

//   )
// }

// export default Work


import work1 from '../../assets/work1.jpg'
import work2 from '../../assets/work2.jpg'
import work3 from '../../assets/work3.jpg'
import work4 from '../../assets/work4.jpg'
import invoice2 from '../../assets/invoice2.jpg'
import ticket from '../../assets/ticket.jpg'
import agency from '../../assets/Agency.jpg'
import iprescribe from '../../assets/iprescribe.jpg'
import ProductApi from '../../assets/ProductApi.jpg'

const projects = [
  {
    title: 'Food Fusion',
    category: 'Food & Restaurant',
    description: 'A food discovery and restaurant experience built with React.',
    image: work1,
    demo: 'https://food-lake-nine.vercel.app/',
    code: 'https://github.com/asenadaniel/Food',
    tech: ['React', 'JavaScript', 'Tailwind CSS'],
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
    tech: ['React', 'CSS'],
  },
  {
    title: 'E-commerce Website',
    category: 'E-commerce',
    description: 'An online shopping interface with product-focused layouts.',
    image: work4,
    demo: 'https://ecommerce-asndaniels-projects.vercel.app/',
    code: 'https://github.com/asenadaniel/ecommerce',
    tech: ['React', 'JavaScript'],
  },
  {
    title: 'Invoice Generator',
    category: 'Productivity Tool',
    description: 'An application designed to simplify invoice creation and management.',
    image: invoice2,
    demo: 'https://invoice-gebnerator.vercel.app/',
    code: 'https://github.com/asenadaniel/invoiceGebnerator',
    tech: ['React', 'JavaScript'],
  },
  {
    title: 'Ticket Generator',
    category: 'Web Application',
    description: 'A conference ticket generator built with an interactive user interface.',
    image: ticket,
    demo: 'https://tidketgenerator.vercel.app/',
    code: 'https://github.com/asenadaniel/tidketgenerator',
    tech: ['React', 'JavaScript'],
  },
  {
    title: 'VolumeUp Agency',
    category: 'Agency Website',
    description: 'A professional agency website with a clean, responsive design.',
    image: agency,
    demo: 'https://volume-up.vercel.app/',
    code: 'https://github.com/asenadaniel/VolumeUP',
    tech: ['React', 'Tailwind CSS'],
  },
  {
    title: 'iPrescribe',
    category: 'Healthcare Platform',
    description: 'A healthcare-focused web application with a user-friendly interface.',
    image: iprescribe,
    demo: 'https://iprescribe-five.vercel.app/',
    code: 'https://github.com/asenadaniel/iprescribe',
    tech: ['React', 'JavaScript'],
  },
  {
    title: 'Products API',
    category: 'Full-Stack Project',
    description: 'A product application demonstrating frontend and API integration.',
    image: ProductApi,
    demo: 'https://products-api-frontend.vercel.app/',
    code: 'https://github.com/asenadaniel/productsAPIFrontend',
    apiCode: 'https://github.com/asenadaniel/productsAPI',
    tech: ['React', 'REST API'],
  },
]

function Work() {
  return (
    <section
      id="work"
      className="w-full min-h-screen bg-[#0a192f] text-gray-300 py-20 px-4 sm:px-6"
    >
      <div className="max-w-[1200px] mx-auto">

        {/* Section Heading */}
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

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-[#112240] rounded-xl overflow-hidden border border-slate-700/50 hover:border-cyan-400/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/20"
            >

              {/* Project Image */}
              <div className="relative overflow-hidden h-56 bg-[#0a192f]">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-4 left-4 bg-[#0a192f]/90 text-cyan-400 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {project.category}
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col min-h-[250px]">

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

                {/* Project Links */}
                <div className="flex flex-wrap gap-3 mt-auto pt-6">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-cyan-500 hover:bg-cyan-400 text-[#0a192f] font-semibold px-4 py-2.5 rounded-lg transition-colors duration-300"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center border border-gray-500 hover:border-cyan-400 hover:text-cyan-400 font-semibold px-4 py-2.5 rounded-lg transition-colors duration-300"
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
