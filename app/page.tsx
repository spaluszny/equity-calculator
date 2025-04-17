// import Image from "next/image";
"use client";
import FormCalculations from "./components/formCalculations";
import { SpeedInsights } from "@vercel/speed-insights/next"
// import Link from "next/link";
import Chart from "./components/chart";
import { useMultistepForm } from "./components/useMultistepForm";
import { useState } from "react";
import { FormEvent } from "react";

type FormData = {
  salary: string,
  strikePrice: string,
  equity: string,
  fullyDiluted: string,
  companyValue: string,
  dilution: string,
  fourYearSalary: number
}

const INITIAL_DATA: FormData = {
  salary: "",
  strikePrice: "",
  equity: "",
  fullyDiluted: "",
  companyValue: "1",
  dilution: ".1",
  fourYearSalary: 0,
}


export default function Home() {

  const [data, setData] = useState(INITIAL_DATA)

  function updateFields(fields: Partial<FormData>) {
    setData(prev => {
      return { ...prev, ...fields }
    })

  }
  const { step, steps, currentStepIndex, isFirstStep, isLastStep, back, next } =
    useMultistepForm([
      <FormCalculations view="form" {...data} updateFields={updateFields} key="calculator" />,
      <FormCalculations view="stats" {...data} updateFields={updateFields} key="calculator" />
    ])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!isLastStep) return  next()
    alert ("success")

  }
  return (
    <>
      {/* <Link
        href="/about"
        className="fixed top-10 right-10 origin-top-right font-bold cursor-pointer text-white"
      ><button>
          How It Works</button>
      </Link> */}



      <div className="md:grid md:grid-cols-2 h-screen">
        <div className="flex flex-col justify-center items-center bg-white text-black p-5 md:w-2/3 mx-auto pb-20">
          <h1 className="font-bold p-2 text-lg md:text-2xl text-t_primary pt-20">
            Equity Start Up Calculator
          </h1>
          <p className="text-center">
            Equity is important when it comes to working for a start up. Use
            this calculator to see how much you could make at your company based
            on your equity.
          </p>
          <div className="block w-sm pt-10">
            <Chart />
          </div>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col justify-center items-center bg-primary pt-20 pb-20">
          {/* <div className="flex-row space-x-4 gap-10">
            {Array.from({ length: steps.length }, (_, index) => (
              <hr key={index} className="w-10 my-4" />
            ))}
          </div> */}
          <div className="w-3/4">
            <div>{step}</div>
            <div className="flex flex-row justify-center">
              {!isFirstStep && <button className="mr-2 mt-5 pr-10 pl-10" onClick={back}>&#60;</button>}
              <button className="ml-2 mt-5 pr-10 pl-10" >&#62;</button></div>
            <p className="text-left ml-3 font-bold">{currentStepIndex + 1} / {steps.length}</p>
          </div>
        </form>

        <SpeedInsights/>
      </div>
      {/* <p className="absolute bottom-300 right-3 lg:bottom-56 lg:right-3 transform -rotate-90 origin-bottom-right text-white text-sm ">
        Created by <Link href="/creator">Sarah Paluszny</Link>
      </p> */}
    </>
  );
}
