// import Image from "next/image";
import CalculatorForm from "./components/form-1";
import Link from "next/link";
import Chart from "./components/chart";

export default function Home() {
  return (
    <>
      <Link
        href="/about"
        className="fixed top-10 right-10 origin-top-right font-bold cursor-pointer text-white hover:text-gray-400"
      >
        How It Works
      </Link>
      <div className="grid grid-cols-2 h-screen">
        <div className="flex flex-col justify-center items-center bg-white text-black">
          <h1 className="font-bold p-2 text-2xl text-t_primary">
            Equity Start Up Calculator
          </h1>
          <p className="w-2/3">
            Equity is important when it comes to working for a start up. Use
            this calculator to see how much you could make at your company based
            on your equity.
          </p>
          <div className="w-sm pt-10">
            <Chart />
          </div>
        </div>
        <div className="flex flex-col justify-center bg-primary">
          <CalculatorForm />
          <div className="flex flex-row justify-center justify-items-center gap-2">
            <button>Previous</button>
            <button>Next</button>
          </div>
        </div>
      </div>
      <p className="fixed bottom-56 right-3 transform -rotate-90 origin-bottom-right text-white text-sm ">
        Created by <a href="https://www.sarahpaluszny.com">Sarah Paluszny</a>
      </p>
    </>
  );
}
