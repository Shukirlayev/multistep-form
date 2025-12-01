const Progress = ({ step }) => {
  const stepTitles = [
    'Shaxsiy ma’lumotlar',
    'Hisob',
    'Sozlamalar',
    'Tasdiqlash',
  ];
  return (
    <div>
      <ul className="steps w-full mb-3">
        {stepTitles.map((title, index) => (
          <li
            key={index}
            className={`step ${
              index <= step ? 'step-primary' : ''
            } text-xs sm:text-sm`}
          >
            {title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Progress;
