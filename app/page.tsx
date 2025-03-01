import Image from "next/image";
import CalculatorForm from "./components/form-1";
import Link from 'next/link';

export default function Home() {
  return (
    <>
    <Link href="/about" className="fixed top-10 right-10 origin-top-right font-bold cursor-pointer text-white hover:text-gray-400">How It Works</Link>
      <div className="grid grid-cols-2 h-screen">
        <div className="flex flex-col justify-center items-center bg-white text-black">
          <h1 className='font-bold p-2 text-2xl'>Equity Start Up Calculator</h1>
          <p className='w-2/3'>Equity is important when it comes to working for a start up. Use this calculator to
            see how much you could make at your company based on your Equity</p>
        </div>
        <div className="flex justify-center items-center bg-primary">
          <CalculatorForm />
          
        </div>
      

      </div>
      <p className="fixed bottom-56 right-3 transform -rotate-90 origin-bottom-right text-white text-sm ">Created by Sarah Paluszny</p>
    </>
  );
}
