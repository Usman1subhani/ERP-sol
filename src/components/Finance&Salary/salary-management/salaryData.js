import EMPLOYEES from '../../../data/employees';
import PaidIcon from '@mui/icons-material/Paid';
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';

// Mapping employees to include salary details
export const SALARY_DATA = EMPLOYEES.map((employee, index) => {
    // Generate different salary types for variety
    const isHourly = index % 3 === 0;
    const basicAmount = index % 2 === 0 ? 85000 + (index * 1000) : 45000 + (index * 500);
    const allowanceAmount = index % 4 === 0 ? 5000 : 2000;
    const deductionAmount = Math.floor(basicAmount * 0.15);

    const overtimeHours = index % 2 === 0 ? 5 + (index % 5) : 0;
    const otRate = isHourly ? 45 * 1.5 : (basicAmount / 160) * 1.5;
    const overtimePay = overtimeHours * otRate;

    // Detailed breakdown for slips
    const hra = Math.floor(basicAmount * 0.1);
    const perfBonus = index % 4 === 0 ? 500 : 0;
    const grossEarnings = basicAmount + hra + perfBonus + overtimePay;

    const incomeTax = Math.floor(grossEarnings * 0.12);
    const pf = Math.floor(basicAmount * 0.05);
    const healthIns = 100;
    const totalDeductions = incomeTax + pf + healthIns;

    return {
        ...employee,
        salaryType: isHourly ? 'Hourly' : 'Monthly',
        payPeriod: 'Oct 2023',
        basicSalary: isHourly ? `$45/hr` : `$${basicAmount.toLocaleString()}`,
        hra: `$${hra.toLocaleString()}`,
        perfBonus: `$${perfBonus.toLocaleString()}`,
        grossEarnings: `$${Math.floor(grossEarnings).toLocaleString()}`,

        incomeTax: `$${incomeTax.toLocaleString()}`,
        providentFund: `$${pf.toLocaleString()}`,
        healthInsurance: `$${healthIns.toLocaleString()}`,
        totalDeductions: `-$${totalDeductions.toLocaleString()}`,

        overtimeHours: overtimeHours > 0 ? `${overtimeHours}h` : '-',
        overtimePay: overtimeHours > 0 ? `+$${Math.floor(overtimePay).toLocaleString()}` : '-',
        netPay: `$${Math.floor(grossEarnings - totalDeductions).toLocaleString()}`,
        netPayFreq: isHourly ? '/mo' : '',
        status: index % 3 === 0 ? 'Pending' : 'Finalized'
    };
});

export const salaryStats = [
    {
        title: 'SALARY TYPES',
        primaryValue: 'Monthly',
        secondaryValue: '/ Hourly',
        tagLabel: 'Default: Monthly Salary',
        footerType: 'tag',
        color: '#2196f3',
        iconPrimary: PaidIcon
    },
    {
        title: 'OVERTIME RULES',
        primaryValue: '1.5x',
        secondaryValue: 'Standard Rate',
        tagLabel: 'Weekend Rate: 2.0x',
        footerType: 'tag',
        color: '#ff9800',
        iconPrimary: AccessTimeFilledIcon
    },
    {
        title: 'TAX & DEDUCTIONS',
        primaryValue: 'Standard',
        secondaryValue: 'Tier 2',
        tagLabel: 'Federal & State Withholding',
        footerType: 'tag',
        color: '#f44336',
        iconPrimary: ReceiptLongIcon
    },
    {
        title: 'BENEFITS',
        primaryValue: 'Active',
        secondaryValue: 'Plan A',
        tagLabel: 'Insurance, Provident Fund',
        footerType: 'tag',
        color: '#4caf50',
        iconPrimary: CardGiftcardIcon
    }
];
