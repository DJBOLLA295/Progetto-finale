import React from 'react';

function Title({ children, color = 'text-white' }) { 
  return (
    <h1 className={`text-center

      
      text-[12px]
      xs:text-[20px]    
      sm:text-[24px] 
      md:text-[28px] 
      lg:text-[32px] 
      xl:text-[36px] 
      2xl:text-[40px] 
      3xl:text-[44px] 
      ${color}         
    `}>
      {children}
    </h1>
  );
}
export default Title;