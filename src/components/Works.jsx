import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { github, gotosite } from '../assets';
import { projects } from '../constants';
import { SectionWrapper } from '../hoc';
import { styles } from '../styles/';
import { fadeIn, textVariant } from '../utils/motion';

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  website_link,
}) => {
  const hasWebsite = Boolean(website_link);
  const hasSource = Boolean(source_code_link);

  return (
    <motion.div variants={fadeIn('up', 'spring', 0.18 * index, 0.65)}>
      <Tilt
        tiltMaxAngleX={12}
        tiltMaxAngleY={12}
        scale={1}
        transitionSpeed={450}
        className='bg-tertiary rounded-2xl xl:max-w-[362px] lg:max-w-[340px] md:max-w-[304px] w-full h-full green-pink-gradient p-[1px]'
      >
        <div className='bg-tertiary w-full h-full rounded-2xl p-4 flex flex-col justify-between'>
          <div>
            <div className='relative w-full rounded-2xl overflow-hidden'>
              <img
                src={image}
                alt={name}
                className='w-full h-[220px] rounded-[10px] object-cover border-[1px] border-secondary'
              />

              {(hasWebsite || hasSource) && (
                <div className='absolute inset-0 flex justify-end m-3 card-img_hover'>
                  {hasWebsite && (
                    <button
                      type='button'
                      onClick={() => window.open(website_link, '_blank', 'noreferrer')}
                      className='black-gradient w-9 h-9 rounded-full border-[1px] border-secondary flex items-center justify-center cursor-pointer mr-2 hover:scale-110 transition-transform duration-200'
                      aria-label={`Open ${name} website`}
                    >
                      <img
                        src={gotosite}
                        alt='Visit website'
                        className='w-4/5 h-4/5 object-contain'
                      />
                    </button>
                  )}

                  {hasSource && (
                    <button
                      type='button'
                      onClick={() =>
                        window.open(source_code_link, '_blank', 'noreferrer')
                      }
                      className='black-gradient w-9 h-9 rounded-full border-[1px] border-secondary flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-200'
                      aria-label={`Open ${name} source code`}
                    >
                      <img
                        src={github}
                        alt='GitHub source code'
                        className='w-4/5 h-4/5 object-contain'
                      />
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className='mt-5'>
              <h3 className='text-white font-bold text-[24px]'>{name}</h3>
              <p className='mt-2 text-secondary text-[14px] leading-[24px]'>
                {description}
              </p>
            </div>
          </div>

          <div className='mt-4 flex flex-wrap gap-2'>
            {tags.map((tag) => (
              <p key={`${name}-${tag.name}`} className={`text-[14px] ${tag.color}`}>
                #{tag.name}
              </p>
            ))}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className='mt-3 text-primary text-[17px] max-w-3xl leading-[30px]'
        >
          These projects show the kind of systems I like building: practical,
          full-stack products with strong backend foundations, clean interfaces,
          and real-world use cases. My work spans Django, React, PostgreSQL,
          machine learning, C++, and systems-focused engineering.
        </motion.p>
      </div>

      <div className='mt-16 flex items-stretch justify-center flex-wrap gap-8'>
        {projects.map((project, index) => (
          <ProjectCard key={project.name} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, 'projects');