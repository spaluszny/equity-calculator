"use client";

// import { useState } from "react";
import { abbreviateNumber } from "js-abbreviation-number";
import { NumericFormat } from 'react-number-format';
import { unabbreviateNumber } from "js-abbreviation-number";

type UserData = {
  salary: string,
  strikePrice: string,
  equity: string,
  fullyDiluted: string,
  companyValue: string,
  dilution: string,
}

type UserFormProps = UserData & {
  updateFields: (fields: Partial<UserData>) => void
}


export default function CalculatorForm({ salary,
  strikePrice,
  equity,
  fullyDiluted,
  companyValue,
  dilution,
  updateFields }: UserFormProps) {
  // const [salary, setSalary] = useState();
  // const [strikePrice, setStrikePrice] = useState();
  // const [equity, setEquity] = useState();
  // const [fullyDiluted, setFullyDiluted] = useState();
  // const [companyValue, setCompanyValue] = useState<number>(1);
  // const [dilution, setDilution] = useState<number>(.1);
  const dilutionPercent = (Number(dilution) * 100).toFixed(0)

  // const handleChangeSalary = (event) => {
  //   setSalary(event.target.value)
  // }

  // const handleChangeStrike = (event) => {
  //   setStrikePrice(event.target.value)
  // }

  // const handleChangeEquity = (event) => {
  //   setEquity(event.target.value)
  // }

  // const handleChangeFully = (event) => {
  //   setFullyDiluted(event.target.value)
  // }
  // const handleChangeDilution = (event) => {
  //   setDilution(event.target.value)
  // }

  const unformatNumber = (event) => {
    if (event != undefined) {
      return event.replace(/,/g, "")
    }
    else
      return 0
  }

  const formatNumber = (event) => {
    if (!isNaN(event)) {
      return event.toLocaleString();
    }
    else
      return 0
  }


  const companyValuationOutput = (pos) => {
    let posOuput = 0;
    if (pos <= 10) {
      posOuput = pos * 10000000
      return abbreviateNumber(posOuput, 0, { symbols: ['', 'k', 'M', 'B', 'T'] });
    } else if (pos <= 19) {
      posOuput = (pos - 9) * 100000000;
      return abbreviateNumber(posOuput, 0, { symbols: ['', 'k', 'M', 'B', 'T'] });
    } else if (pos <= 28) {
      posOuput = (pos - 18) * 1000000000;
      return abbreviateNumber(posOuput, 0, { symbols: ['', 'k', 'M', 'B', 'T'] });
    } else if (pos <= 37) {
      posOuput = (pos - 27) * 10000000000;
      return abbreviateNumber(posOuput, 0, { symbols: ['', 'k', 'M', 'B', 'T'] });
    }
  }

  const salaryNum = Number(unformatNumber(salary));
  const strikeNum = Number(unformatNumber(strikePrice));
  const optionNum = Number(unformatNumber(equity));
  const ofSharesNum = Number(unformatNumber(fullyDiluted)) ;

  const valuationAbbv = companyValuationOutput(companyValue);
  const valuation = unabbreviateNumber(valuationAbbv, ['', 'k', 'M', 'B', 'T']);

  //const sum = salary + num2;

  const finalShareValue =  Number(((1 - Number(dilution)) * valuation) / ofSharesNum);


  const fourYearSalary = salaryNum * 4;
  const fourYearStock = ofSharesNum !== 0 ? Number(optionNum * Math.max(finalShareValue-strikeNum,0)): 0;
  const yearlyStock = ofSharesNum !== 0 ? optionNum * Math.max(finalShareValue-strikeNum,0)/4: 0;
  const fourYearBoth = (fourYearSalary + fourYearStock);

  const yearlyBoth = (salaryNum + yearlyStock);


  // const getStepValue = (companyValue) =>{
  //   if (companyValue < 10000000) return 1000000
  // }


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
          <NumericFormat
            value={salary}
            thousandSeparator=","
            onChange={e => updateFields({ salary: e.target.value })}
            className="w-full p-2 pl-8 border rounded mt-1 text-black"
            placeholder="0"
            required
          />
        </div>
      </label>

      {/*  === 0 ? undefined : Number(e.target.value) */}

      {/* Company Valuation input */}

      <label className="col-span-2">
        Expected company valuation:
        <div className="w-full flex justify-between items-center gap-2">
          <input
            type="range"
            value={companyValue}
            min="0"
            max="37"
            step="1"
            onChange={e => updateFields({ companyValue: e.target.value })}
            // {(e) => setCompanyValue(Number(e.target.value) || 0)}
            className="w-3/4 p-2 rounded mt-1 text-black"
            placeholder="10"
          />
          <p>${companyValuationOutput(companyValue)}</p>
        </div>
      </label>

      {/* Strike price input */}

      <label className="mb-2 mr-6 col-span-2">
        Strike price:
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            $
          </span>
          <NumericFormat
            value={strikePrice}
            thousandSeparator=","
            onChange={e => updateFields({ strikePrice: e.target.value })}
            className="w-full p-2 pl-8 rounded mt-1 text-black"
            placeholder="0"
            
            required
          />
        </div>
      </label>

      {/* Expected additional dilution input */}

      <label className="mb-2 col-span-2">
        Expected additional dilution:
        <div className="w-full flex justify-between items-center gap-2">
          <input
            type="range"
            min="0"
            max=".6"
            step=".01"
            value={dilution}
            onChange={e => updateFields({ dilution: e.target.value })}
            className="w-3/4 p-2 rounded text-black"
            placeholder="0"
          />
          <p>{dilutionPercent}%</p>
        </div>
      </label>

      {/* Equity component */}

      <label className="block mr-6 mb-2 col-span-2">
        Equity component:
        <div className="relative w-full">
          <NumericFormat
            value={equity}
            thousandSeparator=","
            onChange={e => updateFields({ equity: e.target.value })}
            className="w-full p-2 pl-4 rounded mt-1 text-black"
            placeholder="0"
            required
          />
        </div>
      </label>

      {/* Number of fully diluted shares input */}

      <label className="block mb-2 col-span-2">
        Number of fully diluted shares
        <div className="relative w-full">
          <NumericFormat
            value={fullyDiluted}
            thousandSeparator=","
            onChange={e => updateFields({ fullyDiluted: e.target.value })}
            className="w-full p-2 pl-4 border rounded mt-1 text-black"
            placeholder="0"
            required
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
        <p>${formatNumber(fourYearSalary)}</p>
        <p>${formatNumber(fourYearStock)}</p>
      </div>
      <div className="col-span-1 col-start-3 rounded text-white opacity-50 font-light italic">
        <p>from salary</p>
        <p>from equity</p>
      </div>

      <div className="col-span-1  text-white font-bold">
        <p>${formatNumber(salaryNum)}</p>
        <p>${formatNumber(yearlyStock)}</p> 
      </div>

      <hr className="col-span-2 col-start-1 w-3/4"></hr>

      <hr className="col-span-2 col-start-3 w-3/4"></hr>

      <p className="col-span-1 col-start-1  text-white font-bold">Total:</p>

      <p className="col-span-1 col-start-2  text-white font-bold">${formatNumber(fourYearBoth)}</p>

      <p className="col-span-1 col-start-3  text-white font-bold">Total:</p>

      <p className="col-span-1 col-start-4 text-white font-bold">${formatNumber(yearlyBoth)}</p>

    </div>
  );
}
