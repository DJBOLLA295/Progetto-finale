import React from 'react';

function Text({ children, color = '' }) {
  return (
    <p className={`
      text-[10px] pl-[10px]
      xs:text-[12px] xs:pl-[15px]
      sm:text-[16px] sm:pl-[20px]
      md:text-[19px] md:pl-[25px]
      lg:text-[28px] lg:pl-[30px]
      xl:text-[32px] xl:pl-[35px]
      2xl:text-[35px] 2xl:pl-[35px]
      3xl:text-[40px] 3xl:pl-[40px]
      ${color} 
    `}>
      {children}
    </p>
  );
}

export default Text;