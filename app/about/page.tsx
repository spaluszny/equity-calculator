
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalculator } from "@fortawesome/free-solid-svg-icons";
import Link from 'next/link';


export default function Home() {
  return (
    <body className="bg-primary min-h-screen flex justify-center ">
      <div className="w-3/4 lg:w-1/2 pt-44">

        <Link href="/">
          <FontAwesomeIcon icon={faCalculator} className="fixed top-10 right-10 origin-top-right w-10 h-10 cursor-pointer text-white hover:text-gray-400" />
        </Link>

        <h1 className="text-6xl mb-4">How it works</h1>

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
    </body>
  );
}
