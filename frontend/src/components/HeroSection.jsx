// import { Button } from "@/components/ui/button";
// import { Search } from "lucide-react";
// const HeroSection = () => {
//   return (
//       <div className='text-center'>
//           <div className="flex flex-col gap-5 my-10">
         
//           {/* <span className="px-4 py-2 rounded-full bg-gray-100 text-cyan-700 font-semibold ">No 1 Job Hunt Website</span> */}
//               <h1 className="text-4xl font-bold">Search,Apply & <br />Get Your   <span className="text-cyan-800 ">Dream Jobs Now...</span></h1>
//               <div className="flex w-[70%]  h-[50%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto">
//                   <input
//                       type="text"
//                       placeholder="Find your dream jobs.."
//                       className="outline-none border-none w-full"
                  
//                   />
//                   <Button className="rounded-r-full bg-cyan-800 ">
//                       <Search className="h-5 w-5"/>
//                   </Button>
//               </div>
//           </div>
//           </div>
//   )
// }

// export default HeroSection


import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

const TypingEffect = () => {
  const text = "Dream Jobs Now...";
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (index < text.length) {
        setDisplayed(text.slice(0, index + 1));
        setIndex(index + 1);
      } else {
        setTimeout(() => {
          setDisplayed("");
          setIndex(0);
        }, 1000);
      }
    }, 150);

    return () => clearTimeout(timeout);
  }, [index, text]);

  return <span className="text-cyan-800">{displayed}</span>;
};

const HeroSection = () => {
  return (
    <div className="text-center">
      <div className="flex flex-col gap-5 my-10">
        {/* <span className="px-4 py-2 rounded-full bg-gray-100 text-cyan-700 font-semibold ">No 1 Job Hunt Website</span> */}

        <h1 className="text-4xl font-bold">
          Search, Apply & <br />
          Get Your <TypingEffect />
        </h1>

        <div className="flex w-[70%] h-[50%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto">
          <input
            type="text"
            placeholder="Find your dream jobs.."
            className="outline-none border-none w-full"
          />
          <Button className="rounded-r-full bg-cyan-800">
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
