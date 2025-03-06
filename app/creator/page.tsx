import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalculator } from "@fortawesome/free-solid-svg-icons";
import Link from 'next/link';
import Image from 'next/image'


export default function Home() {
    return (
        <body className="bg-primary min-h-screen flex flex-col pt-44">

                <Link href="/">
                    <FontAwesomeIcon icon={faCalculator} className="fixed top-10 right-10 origin-top-right w-10 h-10 cursor-pointer text-white hover:text-gray-400" />
                </Link>

                <div className="flex flex-row justify-center gap-20 flex-wrap">

                    <div className="flex flex-col w-3/4 lg:w-1/4">

                        <h1 className="text-4xl mb-4">Hi&#44; I&#39;m Sarah Paluszny</h1>

                        {/* Horizontal Line */}
                        <hr className="w-10 max-w-m border-t-4 border-gray-300 my-4" />
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
                            dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
                            anim id est laborum.</p>

                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
                            dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
                            anim id est laborum.</p>
                    </div>

                    <div className="flex flex-col justify-center items-center pb-44">

                        <Image src='/sarahpaluszny.JPG' width={300} height={300} alt='picture of creator' className="border-[5px] justify-center" />
                    </div>
                </div>

        </body>
    );
}