import { useState, useEffect } from 'react';

export const useGreeting = () => {
  const [greeting, setGreeting] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const defineTime = () => {
      const currentHour = new Date().getHours();
      if (currentHour < 12) setGreeting('Good Morning');
      else if (currentHour < 18) setGreeting('Good Afternoon');
      else setGreeting('Good Evening');

      const dateOpts: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
      setCurrentDate(new Date().toLocaleDateString(undefined, dateOpts));
    };

    defineTime();
  }, []);

  return { greeting, currentDate };
};
