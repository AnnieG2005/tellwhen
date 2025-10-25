import Image from "next/image";
import React from 'react';

const TwitterIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter"><path d="M22.75 3.65c-.88.39-1.83.65-2.83.77a4.98 4.98 0 0 0-3.6-1.55c-2.45 0-4.44 2.1-4.44 4.68 0 .37.04.73.1 1.08C7.57 8.08 4.07 6.13 1.76 3c-.38.69-.59 1.49-.59 2.37 0 1.62.8 3.05 2.02 3.89-.74-.02-1.44-.23-2.05-.56v.05c0 2.27 1.61 4.15 3.75 4.58-.39.1-.8.15-1.23.15-.3 0-.6-.03-.89-.08.6 1.94 2.33 3.36 4.38 3.41-1.6 1.3-3.62 2.08-5.8 2.08-.38 0-.76-.02-1.13-.07 2.06 1.35 4.52 2.14 7.15 2.14 8.58 0 13.27-7.46 13.27-14.07 0-.22-.0-.43-.01-.65.91-.68 1.69-1.52 2.32-2.48Z"/></svg>
);

const LinkedinIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const GithubIcon = (props) => (
  <svg 
    {...props} 
    version="1.0" 
    xmlns="http://www.w3.org/2000/svg"
    
    viewBox="0 0 300 300"
    preserveAspectRatio="xMidYMid meet"
    
    fill="currentColor" 
    stroke="none"
  >
    <g transform="translate(0.000000,300.000000) scale(0.100000,-0.100000)">
      <path d="M1375 2964 c-319 -47 -498 -111 -715 -256 -109 -72 -301 -258 -371 -358 -159 -228 -261 -497 -273 -722 l-5 -93 20 85 c10 47 29 128 40 180 97 437 438 846 849 1017 76 32 159 62 189 68 274 59 428 66 651 30 75 -13 223 -57 302 -91 93 -39 211 -103 216 -116 2 -4 9 -8 14 -8 19 0 150 -104 229 -181 60 -60 160 -178 207 -245 22 -32 116 -212 130 -249 6 -16 20 -57 32 -90 27 -73 46 -145 55 -205 4 -24 8 -47 10 -50 2 -3 6 -29 10 -59 13 -102 26 -101 20 1 -7 120 -48 290 -104 423 -196 470 -625 813 -1126 900 -90 16 -324 27 -380 19z"/>
      <path d="M704 2366 c-39 -28 -59 -117 -58 -256 1 -69 3 -134 4 -145 1 -11 -16 -49 -38 -84 -55 -84 -79 -152 -92 -255 -13 -105 -5 -224 22 -341 44 -185 134 -313 283 -400 56 -32 184 -86 205 -85 3 0 31 -6 63 -12 60 -13 67 -22 45 -61 -7 -12 -18 -40 -23 -62 -15 -54 -47 -69 -150 -69 -116 1 -171 34 -253 154 -64 96 -153 150 -244 150 -45 0 -59 -4 -78 -25 -24 -26 -24 -26 -6 -60 11 -19 23 -35 27 -35 5 0 35 -26 66 -58 41 -40 73 -86 108 -155 95 -186 199 -250 406 -249 l97 1 5 -32 c6 -42 2 -166 -7 -194 -4 -11 -13 -24 -20 -26 -44 -17 -324 120 -460 226 -23 17 -86 76 -141 132 -235 234 -369 508 -432 880 -15 92 -19 103 -21 65 -2 -24 2 -81 8 -126 41 -311 190 -608 421 -841 151 -152 302 -253 502 -335 82 -35 102 -39 129 -32 50 15 58 42 58 193 l0 133 -37 -7 c-21 -4 -76 -7 -124 -6 -178 0 -281 67 -355 228 -34 76 -90 154 -129 183 -52 38 -93 82 -88 95 8 24 68 29 120 11 74 -25 121 -64 180 -149 61 -86 116 -130 187 -148 52 -13 138 -8 203 11 38 12 43 17 49 49 9 50 41 115 71 146 l26 25 -24 0 c-47 0 -205 38 -274 65 -85 34 -178 98 -235 162 -55 63 -114 188 -136 288 -24 113 -25 310 0 389 22 75 66 163 102 205 26 31 26 33 14 91 -16 74 -8 224 14 298 16 49 19 52 49 52 75 -1 223 -58 337 -129 l45 -29 90 21 c129 29 439 29 570 0 l90 -20 83 48 c111 63 201 98 271 106 l59 6 10 -34 c35 -108 43 -228 21 -326 -11 -50 -11 -53 15 -84 36 -42 80 -130 102 -205 14 -44 18 -90 18 -184 -2 -334 -132 -553 -389 -655 -69 -27 -227 -65 -274 -65 l-25 0 22 -20 c24 -23 60 -87 74 -135 5 -16 9 -147 8 -290 0 -287 3 -303 58 -319 27 -7 46 -3 124 29 206 85 337 173 504 339 127 126 211 241 284 386 92 186 151 414 149 575 l-2 60 -14 -80 c-8 -44 -22 -114 -31 -155 -9 -41 -17 -79 -17 -85 -1 -5 -7 -28 -13 -50 -6 -22 -12 -44 -13 -50 0 -5 -4 -14 -9 -20 -4 -5 -13 -28 -20 -50 -35 -110 -143 -293 -245 -415 -64 -77 -192 -199 -255 -244 -100 -71 -323 -190 -379 -201 -9 -2 -23 -6 -32 -10 -11 -4 -25 2 -37 16 -20 21 -21 34 -21 276 -1 251 -6 306 -37 365 -26 48 -20 55 64 73 255 55 421 183 496 383 50 135 59 189 59 357 -1 107 -21 227 -43 249 -6 6 -10 16 -10 24 0 8 -18 42 -41 76 -23 33 -40 70 -40 81 17 218 3 338 -45 390 -23 25 -30 27 -77 22 -87 -9 -215 -61 -334 -137 -17 -11 -34 -11 -90 -2 -160 27 -205 32 -304 32 -91 0 -177 -10 -323 -36 -35 -6 -52 -1 -155 51 -136 69 -142 72 -201 85 -63 13 -92 12 -116 -4z"/>
    </g>
  </svg>
);



const SocialButton = ({ Icon, label, href }) => (
    <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="
            flex items-center justify-center p-3 rounded-full transition duration-300 ease-in-out
            bg-indigo-500 text-white shadow-lg 
            hover:bg-indigo-600 hover:shadow-xl hover:scale-105 
            focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-opacity-75
            w-12 h-12
        "
        aria-label={label}
    >
        <Icon className="w-6 h-6" />
    </a>
);


export default function Home() {
  
   const profile = {
        name: "Mary Anne Gencianos",
        bio: "We are called dreamers, but we are the one who don't sleep",
        bio2: "My Dream is to be Super Developer",
        image: "malandro.jpg", 
        socials: [
            { id: 1, Icon: TwitterIcon, label: "Twitter", href: "#twitter" },
            { id: 2, Icon: LinkedinIcon, label: "LinkedIn", href: "#linkedin" },
            { id: 3, Icon: GithubIcon, label: "GitHub", href: "#github" },
        ]
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            
            <div className="
                bg-white p-8 sm:p-10 rounded-3xl shadow-2xl transition duration-500 
                w-full max-w-sm 
                md:max-w-3xl 
                lg:max-w-4xl 
                md:flex md:items-center md:space-x-10
                flex flex-col 
                border-t-8 border-indigo-600
            ">

               
                <div className="flex-shrink-0 flex justify-center md:block">
                    <img
                        className="
                            w-36 h-36 md:w-48 md:h-48 
                            rounded-full object-cover 
                            border-4 border-indigo-200 
                            shadow-inner
                        "
                        src="../malandro.jpg"
                    />
                </div>

              
                <div className="mt-6 md:mt-0 md:flex-grow text-center md:text-left">
                    
                   
                    <h1 className="
                        text-3xl sm:text-4xl font-extrabold 
                        text-indigo-800 tracking-tight
                        mt-2 md:mt-0
                    ">
                        {profile.name}
                    </h1>
                    
                    <p className="
                        mt-3 text-lg 
                        text-gray-600 
                        max-w-xl mx-auto md:mx-0
                    ">
                        {profile.bio}
                    </p>

                    <p className="
                        mt-3 text-lg 
                        text-gray-600 
                        max-w-xl mx-auto md:mx-0 
                        text-center;

                    ">
                        {profile.bio2}
                    </p>
                    
                    <div className="
                        mt-8 flex justify-center md:justify-start 
                        space-x-4 
                        lg:space-x-6
                    ">
                        {profile.socials.map(social => (
                            <SocialButton 
                                key={social.id}
                                Icon={social.Icon}
                                label={social.label}
                                href={social.href}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
  
}
