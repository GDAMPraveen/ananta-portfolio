export const animations = {

    fadeUp: {
        hidden: {
            opacity: 0,
            y: 60
        },

        visible: {
            opacity: 1,
            y: 0,

            transition: {
                duration: 1.5,
                ease: "easeOut"
            }
        }
    },


    fadeIn: {

        hidden:{
            opacity:0
        },

        visible:{
            opacity:1,

            transition:{
                duration:2
            }
        }

    },


    floating: {

        animate: {

            y:[0,-20,0],

            transition:{
                duration:5,
                repeat:Infinity,
                ease:"easeInOut"
            }

        }

    },


    glow: {

        animate:{

            opacity:[
                0.4,
                1,
                0.4
            ],

            scale:[
                1,
                1.1,
                1
            ],

            transition:{
                duration:3,
                repeat:Infinity
            }

        }

    },


    treeGrow: {

        hidden:{
            scaleY:0,
            opacity:0,
            transformOrigin:"bottom"
        },


        visible:{
            scaleY:1,
            opacity:1,

            transition:{
                duration:3,
                ease:"easeOut"
            }
        }

    }

};