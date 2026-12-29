import {motion} from "framer-motion";
import {animations} from "../../animations/motion";


export default function Tree(){


return(

<motion.div

variants={animations.treeGrow}

initial="hidden"

animate="visible"


className="
absolute
bottom-0
left-1/2
-translate-x-1/2
"


>


<div
className="
w-72
h-96
bg-gradient-to-t
from-green-900
to-green-600
rounded-t-full
opacity-80
"
/>


</motion.div>


)

}