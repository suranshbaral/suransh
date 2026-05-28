import { motion } from 'framer-motion';
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';

import 'react-vertical-timeline-component/style.min.css';

import { experiences } from '../constants';
import { SectionWrapper } from '../hoc';
import { styles } from '../styles/';
import { textVariant } from '../utils/motion';

const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: '#0b212d',
        color: '#fff',
        borderRadius: '24px',
        padding: '2rem',
      }}
      contentArrowStyle={{
        borderRight: '7px solid #0b212d',
      }}
      date={
        <div className='date-desktop'>
          <span className='text-primary text-[15px] font-medium tracking-wide'>
            {experience.date}
          </span>
        </div>
      }
      iconStyle={{
        background: experience.iconBg,
      }}
      icon={
        <div className='flex justify-center items-center w-full h-full'>
          <img
            src={experience.icon}
            alt={experience.company_name}
            className='w-[60%] h-[60%] object-contain'
          />
        </div>
      }
    >
      <div>
        <p className='date-mobile text-primary mb-2'>
          {experience.date}
        </p>

        <h3 className='text-white text-[28px] font-bold leading-tight'>
          {experience.title}
        </h3>

        <p className='text-primary text-[17px] font-semibold mt-2'>
          {experience.url ? (
            <a
              href={experience.url}
              target='_blank'
              rel='noreferrer'
              className='hover:text-clr_blue hover:underline transition-colors duration-300'
            >
              {experience.company_name}
            </a>
          ) : (
            experience.company_name
          )}
        </p>
      </div>

      {experience.points?.length > 0 && (
        <ul className='custom-list mt-6 list-disc ml-5 space-y-4'>
          {experience.points.map((point, index) => (
            <li
              key={`experience-point-${index}`}
              className='text-white-100 text-[15px] pl-1 tracking-wide leading-[28px]'
            >
              {point}
            </li>
          ))}
        </ul>
      )}
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>
          What I have done so far
        </p>

        <h2 className={styles.sectionHeadText}>
          Work Experience.
        </h2>
      </motion.div>

      <div className='mt-20 flex flex-col'>
        <VerticalTimeline lineColor='rgba(255,255,255,0.08)'>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`${experience.company_name}-${index}`}
              experience={experience}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, 'work');