'use client';
import CalculatorForm from './form-1';
import FormStats from './formStats';

export default function FormCalculations({ view, updateFields, ...formData }) {

    const unformatNumber = (value) => Number((value || '0').toString().replace(/,/g, ''));

    const getValuation = (pos: number) => {
        if (pos <= 10) return pos * 10000000;
        if (pos <= 19) return (pos - 9) * 100000000;
        if (pos <= 28) return (pos - 18) * 1000000000;
        if (pos <= 37) return (pos - 27) * 10000000000;
        return 0;
    };

    const rawValuation = getValuation(Number(formData.companyValue));
    const valuation = (1 - Number(formData.dilution)) * rawValuation;
    const optionNum = Number(unformatNumber(formData.equity));

    const ofSharesNum = Number(unformatNumber(formData.fullyDiluted));
    const strikeNum = Number(unformatNumber(formData.strikePrice));

    const fourYearSalary = Number(unformatNumber(formData.salary)) * 4;
    const finalShareValue = ofSharesNum !== 0 ? valuation / ofSharesNum : 0;
    const yearlyStock = ofSharesNum !== 0 ? (optionNum * Math.max(finalShareValue - strikeNum, 0)) / 4 : 0;
    const fourYearStock = ofSharesNum !== 0 ? Number(optionNum * Math.max(finalShareValue - strikeNum, 0)) : 0;
    const fourYearBoth = (fourYearSalary + fourYearStock);
    const yearlyBoth = (Number(unformatNumber(formData.salary)) + yearlyStock);


    return (
        <div>
            {view === 'form' && (
                <CalculatorForm
                salary={''} strikePrice={''} equity={''} fullyDiluted={''} companyValue={''} dilution={''} {...formData}
                updateFields={updateFields}
                fourYearSalary={fourYearSalary}
                yearlyStock={yearlyStock}
                fourYearStock={fourYearStock}
                fourYearBoth={fourYearBoth}
                yearlyBoth={yearlyBoth}                />
            )}
            {view === 'stats' && (
                <FormStats
                    // yearlyStock={yearlyStock} 
                    fourYearBoth={fourYearBoth}
                    yearlyBoth={yearlyBoth} yearlyStock={0} />
            )}
        </div>
    );
}




// const unformatNumber = (event) => event?.replace(/,/g, "") || 0;

// //   const salaryNum = Number(unformatNumber(formData.salary));
// const strikeNum = Number(unformatNumber(formData.strikePrice));
// const optionNum = Number(unformatNumber(formData.equity));
// const ofSharesNum = Number(unformatNumber(formData.fullyDiluted));

// const getValuation = (pos: number) => {
//     if (pos <= 10) return pos * 10000000;
//     if (pos <= 19) return (pos - 9) * 100000000;
//     if (pos <= 28) return (pos - 18) * 1000000000;
//     if (pos <= 37) return (pos - 27) * 10000000000;
//     return 0;
// };

// const rawValuation = getValuation(Number(formData.companyValue));
// const valuation = (1 - Number(formData.dilution)) * rawValuation;
// const fourYearSalary = Number(unformatNumber(formData.salary)) * 4;

// const finalShareValue = ofSharesNum !== 0 ? valuation / ofSharesNum : 0;
// const yearlyStock = ofSharesNum !== 0 ? (optionNum * Math.max(finalShareValue - strikeNum, 0)) / 4 : 0;

// const fourYearStock = ofSharesNum !== 0 ? Number(optionNum * Math.max(finalShareValue - strikeNum, 0)) : 0;
// const fourYearBoth = (fourYearSalary + fourYearStock);

// const yearlyBoth = (Number(formData.salary) + yearlyStock);