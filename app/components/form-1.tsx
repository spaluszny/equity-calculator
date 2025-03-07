"use client";

import { useEffect, useState } from "react";
import { abbreviateNumber } from "js-abbreviation-number";

export default function CalculatorForm() {
  const [salary, setSalary] = useState<number>([]);
  const [num2, setNum2] = useState<number>(0);
  const [companyValue, setCompanyValue] = useState<number>(0);
  const sum = salary + num2;
  const fourYearSalary = salary * 4;

  const companyValueAbv = abbreviateNumber(companyValue,0, {symbols: ['', 'k', 'M', 'B' , 'T']})


  return (
    <div className="grid grid-cols-4 max-w-lg mx-auto">
      <h2 className="col-span-4 text-2xl font-semibold mb-4">
        First, what&#39;s your situation?
      </h2>

      {/* gross salary input */}

      <label className="mr-6 mb-2 col-span-2 ">
        Gross yearly salary:
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            $
          </span>
          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value) || [])}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0"
          />
        </div>
      </label>

      {/*  === 0 ? undefined : Number(e.target.value) */}

      {/* Company Valuation input */}

      <label className="mr-6 mb-2 col-span-2 ">
        Expected company valuation:
        <div className="w-full">
          <input
            type="range"
            value={companyValue}
            min ="0"
            max = "1000000000"
            step={1000000}
            onChange={(e) => setCompanyValue(Number(e.target.value) || 0)}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0"
          />
         <p>{companyValueAbv}</p> 
        </div>

      </label>

      {/* Strike price input */}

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

      {/* Expected additional dilution input */}

      <label className="mb-2 col-span-2">
        Expected additional dilution:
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

      {/* Equity component */}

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

      {/* Number of fully diluted shares input */}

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

      <p className="col-span-4 pt-4 font-extrabold">Package value</p>
      <div className="col-span-2 rounded text-white">
        <p>After 4 years</p>
      </div>

      <div className="col-span-2 rounded text-white">
        <p>Yearly</p>
      </div>

      <div className="col-span-1 rounded text-white opacity-50 font-light italic">
        <p>from salary</p>
        <p>from equity</p>
      </div>

      <div className="col-span-1 rounded text-white font-bold">
        <p>${fourYearSalary}</p>
        <p>${sum}</p>
      </div>
      <div className="col-span-1 col-start-3 rounded text-white opacity-50 font-light italic">
        <p>from salary</p>
        <p>from equity</p>
      </div>

      <div className="col-span-1  text-white font-bold">
        <p>${salary}</p>
        <p>${sum}</p>
      </div>

      <hr className="col-span-2 col-start-1 w-3/4"></hr>

      <hr className="col-span-2 col-start-3 w-3/4"></hr>

      <p className="col-span-1 col-start-1  text-white font-bold">Total:</p>

      <p className="col-span-1 col-start-2  text-white font-bold">${sum}</p>

      <p className="col-span-1 col-start-3  text-white font-bold">Total:</p>

      <p className="col-span-1 col-start-4 text-white font-bold">${sum}</p>

      {/* Form buttons */}
      <button className="col-start-2 mr-2 mt-5">&#60;</button>
      <button className="col-start-3 ml-2 mt-5">&#62;</button>

    </div>
  );
}
