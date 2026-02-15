import Image from "next/image"

export default function Home() {
    return (
        <div className="bg-gradient-to-b from-[#819A91] to-[#A7C1A8] py-[8rem]">
            <div className="p-20 bg-[#EEEFE0] w-3/4 rounded-3xl mx-auto">
                <div>
                    <h1 className="w-2/3">Start Up Equity Calculator</h1>
                    {/* <Image src='/money.gif' alt='Money Gif' width={100} height={100}/> */}

                </div>


                <p>Equity is important when it comes to working a start-up. Use this calculator to see how much you can make. For more information, check out this open source guide for better understanding of your equity. </p>

                <div className="pt-10">
                    <h2>What's Your Company's Situation?</h2>

                    <div className="flex flex-col">
                        <label>Prefered Price</label>
                        <input className="w-[200px]"></input>
                    </div>

                    <div className="flex flex-col">
                        <label>Company Valuation</label>
                        <input className="w-[200px]"></input>
                    </div>

                </div>

                <div className="pt-10">
                    <h2>What's Your Situation?</h2>

                    <p>Stock Option</p>

                    <div className="flex flex-col">
                        <label>Number of Options</label>
                        <input className="w-[200px]"></input>
                    </div>

                    <div className="flex flex-col">
                        <label>Strike Price</label>
                        <input className="w-[200px]"></input>
                    </div>

                </div>

                <div className="pt-10">
                    <h2>What's Your Vesting Schedule Like?</h2>

                    <div className="flex flex-col">
                        <label>Percent Vested</label>
                        <input className="w-[200px]"></input>
                    </div>

                </div>

                <div className="pt-10">
                    <h2>How Many Vesting Rounds?</h2>

                    <div className="flex flex-col">
                        <label>Number of Rounds</label>
                        <input className="w-[200px]" type='dropdown'></input>
                    </div>

                    <div className="flex flex-col">
                        <label>New Shares Issued</label>
                        <input className="w-[200px]"></input>
                    </div>

                    <div className="flex flex-col">
                        <label>Money Invested</label>
                        <input className="w-[200px]"></input>
                    </div>

                </div>


            </div>

        </div>
    )
}