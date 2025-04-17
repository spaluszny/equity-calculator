type Props = {
    yearlyStock: number
    fourYearBoth: number
    yearlyBoth: number
}

export default function FormStats({ yearlyBoth, fourYearBoth }: Props) {
    return (
        <div className="p-4 text-white rounded h-[500px] flex flex-col justify-center">

            <h1 className="font-bold p-2 text-2xl">Congrats, here are your stats!</h1>

            <div className="p-4 text-white rounded">
                <p className="font-bold">Estimated Yearly Equity and Compensation Value:</p>
                <p className="text-xl">${yearlyBoth.toLocaleString()}</p>
            </div>

            <div className="p-4 text-white rounded">
                <p className="font-bold">Estimated Equity and Compensation Value After 4 Years:</p>
                <p className="text-xl">${fourYearBoth.toLocaleString()}</p>
            </div>
        </div>


    );
}