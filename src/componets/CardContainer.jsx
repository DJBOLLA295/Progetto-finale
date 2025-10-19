import React from 'react';

function CardContainer({ children, bgColor = 'bg-white', rounded = 'rounded-lg' }) {
  return (
    <div className={`flex flex-col items-center  w-full mx-auto p-8 text-center     
      ${bgColor}  
      ${rounded}      
      max-w-[300px] 
      xs:max-w-[400px]       
      sm:max-w-[550px]       
      md:max-w-[650px]
      lg:max-w-[850px]      
      xl:max-w-[1050px]      
      2xl:max-w-[1250px]
      3xl:max-w-[1450px]
      `}>
      {children}
    </div>
  );
}

export default CardContainer;