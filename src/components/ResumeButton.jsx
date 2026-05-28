const ResumeButton = () => {
  return (
    <a
      href='/suransh_resume.pdf'
      target='_blank'
      rel='noreferrer'
      className='
        text-white
        text-[18px]
        font-medium
        hover:text-primary
        transition-colors
        duration-200
        border
        border-white/30
        px-4
        py-1.5
        rounded-full
        hover:border-primary
      '
    >
      Resume
    </a>
  );
};

export default ResumeButton;