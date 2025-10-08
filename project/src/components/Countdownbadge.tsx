import React, { useState, useEffect } from "react";

const CountdownBadge: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Helper: Get the last day of the current month
  const getEndOfMonth = (): Date => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59); 
    // 0th day of next month = last day of current month
  };

  useEffect(() => {
    let targetDate = getEndOfMonth();

    const updateCountdown = () => {
      const now = new Date().getTime();
      let distance = targetDate.getTime() - now;

      // When time is up → reset for next month
      if (distance <= 0) {
        targetDate = getEndOfMonth(); // reset to new month end
        distance = targetDate.getTime() - now;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="
       fixed 
       top-6 right-3 
       top-[65%]    
       sm:top-40 sm:right-5 
       md:top-16 md:right-8 
       lg:top-40 lg:right-12
       z-50 
       flex flex-col items-center justify-center 
       w-28 h-28 
       sm:w-40 sm:h-40
       md:w-40 md:h-40
       lg:w-40 lg:h-40
       rounded-full 
       bg-gradient-to-r from-red-500 to-orange-500 
       text-white 
       shadow-2xl 
       border-4 border-white
      "
    >
      <span className="text-[0.65rem] sm:text-xs md:text-sm lg:text-lg font-bold uppercase tracking-wide animate-bounce">
        Hurry Up!
      </span>
      <span className="text-[0.55rem] sm:text-xs md:text-sm font-semibold animate-pulse">
        Limited Seats
      </span>
      <div className="mt-1 text-center">
        <div className="text-xs sm:text-sm md:text-base lg:text-lg font-bold">
          {String(timeLeft.days).padStart(2, "0")}d
        </div>
        <div className="text-[0.55rem] sm:text-xs md:text-sm">
          {String(timeLeft.hours).padStart(2, "0")}h :{" "}
          {String(timeLeft.minutes).padStart(2, "0")}m :{" "}
          {String(timeLeft.seconds).padStart(2, "0")}s
        </div>
      </div>
    </div>
  );
};

export default CountdownBadge;

// import React, { useState, useEffect } from "react";

// const CountdownBadge: React.FC = () => {
//   const [timeLeft, setTimeLeft] = useState({
//     days: 0,
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   });

//   useEffect(() => {
//     const targetDate = new Date();
//     targetDate.setDate(targetDate.getDate() + 15); // 15-day countdown

//     const updateCountdown = () => {
//       const now = new Date().getTime();
//       const distance = targetDate.getTime() - now;

//       if (distance <= 0) {
//         setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
//         return;
//       }

//       setTimeLeft({
//         days: Math.floor(distance / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
//         minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
//         seconds: Math.floor((distance % (1000 * 60)) / 1000),
//       });
//     };

//     updateCountdown();
//     const timer = setInterval(updateCountdown, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div
//       className="
//        fixed 
//     top-6 right-3 
//      top-[65%]    
//     sm:top-40 sm:right-5 
//     md:top-16 md:right-8 
//     lg:top-40 lg:right-12
//     z-50 
//     flex flex-col items-center justify-center 
//     w-28 h-28 
//     sm:w-40 sm:h-40
//     md:w-40 md:h-40
//     lg:w-40 lg:h-40
//     rounded-full 
//     bg-gradient-to-r from-red-500 to-orange-500 
//     text-white 
//     shadow-2xl 
//     border-4 border-white
//       "
//     >
//       <span className="text-[0.65rem] sm:text-xs md:text-sm lg:text-lg font-bold uppercase tracking-wide animate-bounce">
//         Hurry Up!
//       </span>
//       <span className="text-[0.55rem] sm:text-xs md:text-sm font-semibold animate-pulse">
//         Limited Seats
//       </span>
//       <div className="mt-1 text-center">
//         <div className="text-xs sm:text-sm md:text-base lg:text-lg font-bold">
//           {String(timeLeft.days).padStart(2, "0")}d
//         </div>
//         <div className="text-[0.55rem] sm:text-xs md:text-sm">
//           {String(timeLeft.hours).padStart(2, "0")}h :{" "}
//           {String(timeLeft.minutes).padStart(2, "0")}m :{" "}
//           {String(timeLeft.seconds).padStart(2, "0")}s
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CountdownBadge;
