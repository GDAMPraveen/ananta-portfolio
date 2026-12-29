import {motion} from "framer-motion";
import {animations} from "../../animations/motion";


export default function Sky(){

return(

<div className="absolute inset-0">


<motion.div

variants={animations.glow}

animate="animate"

className="
absolute
top-20
left-1/2
w-40
h-40
rounded-full
bg-yellow-300
blur-3xl
opacity-60
"

/>


</div>

)

}