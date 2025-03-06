"use client";

import { useState } from "react";

export default function CalculatorForm() {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const sum = num1 + num2;

  return (
    <div className="grid grid-cols-4 max-w-lg mx-auto">
      <h2 className="col-span-4 text-2xl font-semibold mb-4">
        First, what&#39;s your situation?
      </h2>

      <label className="mr-6 mb-2 col-span-2 ">
        Gross yearly salary:
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            $
          </span>
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(Number(e.target.value) || 0)}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0"
          />
        </div>
      </label>

      <label className="mr-6 mb-2 col-span-2 ">
        Expected company valuation
        <div className="relative w-full">
          <input
            type="range"
            value={num1}
            onChange={(e) => setNum1(Number(e.target.value) || 0)}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0"
          />
        </div>
      </label>

      <label className="mb-2 mr-6 col-span-2">
        Strike price:
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            $
          </span>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(Number(e.target.value) || 0)}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0"
          />
        </div>
      </label>

      <label className="mb-2 col-span-2">
        Strike price:
        <div className="relative w-full">
          <input
            type="range"
            value={num2}
            onChange={(e) => setNum2(Number(e.target.value) || 0)}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0"
          />
        </div>
      </label>


      <label className="block mr-6 mb-2 col-span-2">
        Equity component:
        <div className="relative w-full">
          <input
            type="number"
            // value={num2}
            //onChange={(e) => setNum2(Number(e.target.value) || 0)}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0"
          />
        </div>
      </label>

      <label className="block mb-2 col-span-2">
      Number of fully diluted shares
        <div className="relative w-full">
          <input
            type="number"
            // value={num2}
            //onChange={(e) => setNum2(Number(e.target.value) || 0)}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0"
          />
        </div>
      </label>
      <p className="col-span-4">Package value</p>
      <div className="col-span-2 mt-4 p-2 rounded text-white">
        <p>After 4 years</p>
      </div>

      <div className="col-span-2 mt-4 p-2 rounded text-white">
        <p>Yearly</p>
      </div>

      <div className="col-span-1 mt-4 p-2 rounded text-white opacity-50 font-light italic">
        <p>from salary</p>
        <p>from equity</p>
        
      </div>
      <div className="col-span-1 mt-4 p-2 rounded text-white font-bold">
        <p>{sum}</p>
        <p>{sum}</p>
      </div>
      <hr className="col-span-2 col-start-1"></hr>

      <div className="col-span-1 col-start-2 p-2 rounded text-white font-bold">
        <p>{sum}</p>
      
      </div>


            <button className="col-start-2 mr-2 mt-5">&#60;</button>
            <button className="col-start-3 ml-2 mt-5">&#62;</button>
      
    </div>
  );
}
