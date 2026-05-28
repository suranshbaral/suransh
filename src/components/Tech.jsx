import {
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiLinux,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTensorflow,
  SiTypescript,
} from 'react-icons/si';

import { FaAws } from 'react-icons/fa';

import { SectionWrapper } from '../hoc';

const technologies = [
  { name: 'Python', icon: SiPython },
  { name: 'Django', icon: SiDjango },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'React', icon: SiReact },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'C++', icon: SiCplusplus },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'Docker', icon: SiDocker },
  { name: 'Linux', icon: SiLinux },
  { name: 'AWS', icon: FaAws },
  { name: 'TensorFlow', icon: SiTensorflow },
];

const Tech = () => {
  return (
    <div className='w-full py-8'>
      <div className='text-center mb-14'>
        <p className='text-primary text-[15px] uppercase tracking-[4px]'>
          My Stack
        </p>

        <h2 className='text-white font-black lg:text-[52px] md:text-[42px] sm:text-[36px] text-[30px] mt-2'>
          Technologies.
        </h2>

        <p className='mt-4 text-white-100 text-[16px] max-w-2xl mx-auto leading-[28px]'>
          Technologies I use to build full-stack products, backend systems,
          cloud deployments, and machine learning applications.
        </p>
      </div>

      <div className='grid xl:grid-cols-6 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-3 grid-cols-2 gap-y-12 gap-x-6 place-items-center'>
        {technologies.map((technology) => {
          const Icon = technology.icon;

          return (
            <div
              key={technology.name}
              className='group flex flex-col items-center justify-center'
            >
              <div className='relative xs:w-32 xs:h-32 w-24 h-24 rounded-full transition-all duration-500 group-hover:-translate-y-3 group-hover:scale-105'>
                <div className='absolute inset-0 rounded-full bg-gradient-to-br from-clr_blue/30 via-white/10 to-transparent blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500' />

                <div className='relative w-full h-full rounded-full border border-white/10 bg-[#0b212d]/80 flex items-center justify-center shadow-[inset_0_0_25px_rgba(255,255,255,0.08)] group-hover:border-clr_blue/60 group-hover:shadow-[0_0_35px_rgba(59,130,246,0.35)] transition-all duration-500'>
                  <Icon className='text-[44px] xs:text-[56px] text-white group-hover:text-clr_blue transition-colors duration-300' />
                </div>
              </div>

              <p className='mt-4 text-white-100 text-[15px] font-medium tracking-wide transition-colors duration-300 group-hover:text-clr_blue'>
                {technology.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SectionWrapper(Tech, 'tech');