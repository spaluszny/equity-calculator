import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalculator } from "@fortawesome/free-solid-svg-icons";
// import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import Link from 'next/link';
import Image from 'next/image'


export default function Home() {
    return (
        <body className="bg-primary min-h-screen flex flex-col pt-44">

                <Link href="/">
                    <FontAwesomeIcon icon={faCalculator} className="fixed top-10 right-10 origin-top-right w-10 h-10 cursor-pointer text-white hover:text-gray-400" />
                </Link>

                <div className="flex flex-row justify-center gap-20 flex-wrap">

                    <div className="flex flex-col w-3/4 lg:w-1/3">

                        <h1 className="text-3xl font-bold mb-4">Hi&#44; I&#39;m Sarah Paluszny</h1>

                        {/* Horizontal Line */}
                        <hr className="w-10 max-w-m border-t-4 border-gray-300 my-4" />
                        <p className="text-lg font-light">I&#39;m a frontend developer passionate about creating visually stunning websites
                            with a focus on functionality.  </p>
                    </div>

                    {/* <Link href="https://www.linkedin.com/in/sarah-paluszny/">
                    <FontAwesomeIcon icon={faLinkedin} className="w-10 h-10 cursor-pointer text-white hover:text-gray-400" />
                </Link> */}

                    <div className="flex flex-col justify-center items-center pb-44">

                        <Image src='/sarahpaluszny.JPG' width={300} height={300} alt='picture of creator' className="border-[5px] justify-center" />
                    </div>
                </div>

        </body>
    );
}