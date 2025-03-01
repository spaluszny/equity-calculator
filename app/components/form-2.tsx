"use client";

import { useState } from "react";

export default function Form2() {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const sum = num1 + num2;

  return (
    <div className="p-4 max-w-md mx-auto border-black border-2">
      <h2 className="text-2xl font-semibold mb-4">
        Next, what&#39;s your companies situation?
      </h2>

      <label className="block mb-2 ">
        Gross Yearly Salary:
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            $
          </span>
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(Number(e.target.value) || 0)}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
          />
        </div>
      </label>

      <label className="block mb-2">
        Strike Price:
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            $
          </span>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(Number(e.target.value) || 0)}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0.00"
          />
        </div>
      </label>

      <div className="mt-4 p-2 bg-gray-100 rounded text-black">
        <strong>Sum: {sum}</strong>
      </div>

      <p className="relative right-0 p-2">2 / 4</p>
    </div>
  );
}
