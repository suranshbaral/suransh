import { motion } from 'framer-motion';
import React from 'react';
import { SectionWrapper } from '../hoc';
import { styles } from '../styles/';
import { fadeIn, textVariant } from '../utils/motion';

const About = () => {
	return (
		<>
			<motion.div variants={textVariant()}>
				<p className={styles.sectionSubText}>Introduction</p>
				<h2 className={styles.sectionHeadText}>Overview.</h2>
			</motion.div>

			<motion.p
  variants={fadeIn('', '', 0.2, 1)}
  className='mt-4 text-primary text-[17px] max-w-3xl leading-[30px]'
>
  I'm Suransh — a computer engineer based in Colorado, originally from Kathmandu, Nepal.

  <br /><br />

  I've always been drawn to building things and leading people. At 19, I founded 
  Gharmai Tuition, an ed-tech platform connecting students with tutors across Nepal. 
  Before writing production APIs, I was managing teams of 100+ volunteers at concerts 
  with over 10,000 attendees.

  <br /><br />

  Since then, I've worked across full-stack engineering, backend systems, and machine learning — 
  building products from the ground up, including{' '}
  <a
    href="https://retailsamadhan.com"
    target="_blank"
    rel="noreferrer"
    className="text-clr_blue hover:underline"
  >
    Retail Samadhan
  </a>.
  
  <br /><br />

  I care deeply about ownership, clean systems, and solving real problems. 
  Whether it's designing APIs, structuring databases, or helping a team move faster, 
  I try to bring clarity, reliability, and curiosity into the work.

  <br /><br />

  I'm still early in my journey — but I'm building for the long run.
</motion.p>
		</>
	);
};

export default SectionWrapper(About, 'about');
