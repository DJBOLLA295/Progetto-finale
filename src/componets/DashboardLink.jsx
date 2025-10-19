import React from 'react';
import { Link } from 'react-router-dom';

function DashboardLink({ to, children, ...props }) {
  return (
    <Link
      to={to}
      className={`flex items-center justify-center text-center
        rounded-lg shadow-md transition-colors duration-300
        bg-blue-600 hover:bg-blue-700 text-white font-bold
        text-[8px] pl-[10px] w-[90px] h-[30px]
        xs:text-[12px] xs:pl-[15px] xs:w-[120px] xs:h-[35px]
        sm:text-[15px] sm:pl-[20px] sm:w-[150px] sm:h-[40px]
        md:text-[19px] md:pl-[25px] md:w-[190px] md:h-[50px]
        lg:text-[28px] lg:pl-[30px] lg:w-[280px] lg:h-[70px]
        xl:text-[32px] xl:pl-[35px] xl:w-[320px] xl:h-[80px]
        2xl:text-[35px] 2xl:pl-[35px] 2xl:w-[350px] 2xl:h-[85px]
        3xl:text-[40px] 3xl:pl-[40px] 3xl:w-[400px] 3xl:h-[95px]
      `}
      {...props}
    >
      {children}
    </Link>
  );
}

export default DashboardLink;