import { motion } from "framer-motion";
import { useMemo } from "react";


export default function Particles(){

const stars = useMemo(()=>{

return Array.from({length:50}).map(()=>({

left: Math.random()*100,
top: Math.random()*100,
duration: 4 + Math.random()*5

}));

},[]);


return(

<div className="absolute inset-0">

{
stars.map((star,index)=>(

<motion.div

key={index}

className="
absolute
w-1
h-1
bg-white
rounded-full
"

style={{

left:`${star.left}%`,
top:`${star.top}%`

}}

animate={{

y:[0,-80,0],

opacity:[0,1,0]

}}

transition={{

duration:star.duration,

repeat:Infinity

}}

/>

))
}

</div>

)

}