import React from 'react';
import { Link } from 'react-router-dom';

function LinkNavBar({ to, children, ...props }) {
  return (
    <Link
      className='hover:underline 
      text-[8px]
      xs:text-[10px]
      sm:text-[12px]
      md:text-[16px]
      lg:text-[18px]
      xl:text-[20px]
      2xl:text-[24px]
      3xl:text-[28px]'
      to={to}
      {...props}
    >
      {children}
    </Link>
  );
}

export default LinkNavBar;