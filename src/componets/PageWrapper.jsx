import React from 'react';

function PageWrapper({ children }) {
  return (
    <div className=" bg-gray-100  p-8 flex flex-col items-center justify-center
      w-[350px] rounded-md h-auto 
      xs:w-[450px]
      sm:w-[600px]
      md:w-[700px]
      lg:w-[900px]
      xl:w-[1100px] 
      2xl:w-[1300px] 
      3xl:w-[1500px] 
      md:h-[400px]      
      lg:h-[500px]
      xl:h-[600px]
      2xl:h-[700px]
      3xl:h-[800px]
    ">
      {children}
    </div>
  );
}

export default PageWrapper;