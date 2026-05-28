import { socials } from '../constants';
import { SectionWrapper } from '../hoc';

const Socials = () => {
  return (
    <div className='flex flex-row flex-wrap justify-center items-center max-w-[420px] mx-auto gap-6 mt-4'>
      {socials.map((social) => {
        const Icon = social.icon;

        return (
          <a
            key={social.name}
            href={social.link}
            target='_blank'
            rel='noreferrer'
            className='group'
          >
            <div
              className='
                xs:w-24 xs:h-24
                w-[70px] h-[70px]
                rounded-full
                bg-[#0b212d]/90
                border border-white/10
                flex items-center justify-center
                transition-all duration-300
                group-hover:-translate-y-2
                group-hover:border-clr_blue/60
                group-hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]
              '
            >
              <Icon
                className='
                  text-white
                  xs:text-[42px]
                  text-[30px]
                  transition-all duration-300
                  group-hover:text-clr_blue
                  group-hover:scale-110
                '
              />
            </div>
          </a>
        );
      })}
    </div>
  );
};

export default SectionWrapper(Socials, 'socials');