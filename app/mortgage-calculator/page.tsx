'use client';

import React, { useMemo, useState } from 'react';
import { Phone, Printer } from 'lucide-react';
import PageHero from '@/components/media/page-hero';
import SectionImage from '@/components/media/section-image';
import ImageCta from '@/components/media/image-cta';
import HeadingPhotoGrid from '@/components/media/heading-photo-grid';
import { BUSINESS, gbpProfileHref, telHref } from '@/lib/business';

export default function MortgageCalculatorPage() {
  const [formData, setFormData] = useState({
    homePrice: 1250000,
    downPayment: 250000,
    downPaymentPercent: 20,
    loanAmount: 1000000,
    interestRate: 6.5,
    loanTerm: 30,
    propertyTax: 9500,
    insurance: 2800,
    hoa: 350,
  });

  const { monthlyPayment, amortization } = useMemo(() => {
    const loanAmount = Math.max(0, formData.homePrice - formData.downPayment);
    const monthlyRate = Math.max(0, formData.interestRate) / 100 / 12;
    const numberOfPayments = Math.max(1, formData.loanTerm * 12);

    const monthlyPI =
      monthlyRate === 0
        ? loanAmount / numberOfPayments
        : (loanAmount *
            (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
          (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const monthlyTax = Math.max(0, formData.propertyTax) / 12;
    const monthlyInsurance = Math.max(0, formData.insurance) / 12;
    const hoa = Math.max(0, formData.hoa);
    const total = monthlyPI + monthlyTax + monthlyInsurance + hoa;

    let balance = loanAmount;
    const schedule: Array<{
      year: number;
      principal: number;
      interest: number;
      balance: number;
    }> = [];

    for (let year = 1; year <= Math.min(formData.loanTerm, 30); year++) {
      let yearlyPrincipal = 0;
      let yearlyInterest = 0;
      for (let month = 1; month <= 12; month++) {
        const interestPayment = balance * monthlyRate;
        const principalPayment = Math.min(balance, monthlyPI - interestPayment);
        yearlyPrincipal += principalPayment;
        yearlyInterest += interestPayment;
        balance = Math.max(0, balance - principalPayment);
      }
      schedule.push({
        year,
        principal: yearlyPrincipal,
        interest: yearlyInterest,
        balance,
      });
    }

    return {
      monthlyPayment: {
        principalAndInterest: Number.isFinite(monthlyPI) ? monthlyPI : 0,
        tax: monthlyTax,
        insurance: monthlyInsurance,
        hoa,
        total: Number.isFinite(total) ? total : 0,
      },
      amortization: schedule,
    };
  }, [formData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    const numValue = Number.isNaN(parseFloat(value)) ? 0 : parseFloat(value);

    if (name === 'downPaymentPercent') {
      const clamped = Math.min(100, Math.max(0, numValue));
      const newDownPayment = (formData.homePrice * clamped) / 100;
      setFormData((prev) => ({
        ...prev,
        downPaymentPercent: clamped,
        downPayment: newDownPayment,
        loanAmount: Math.max(0, prev.homePrice - newDownPayment),
      }));
    } else if (name === 'downPayment') {
      const clamped = Math.min(formData.homePrice, Math.max(0, numValue));
      const newPercent =
        formData.homePrice > 0 ? (clamped / formData.homePrice) * 100 : 0;
      setFormData((prev) => ({
        ...prev,
        downPayment: clamped,
        downPaymentPercent: Number(newPercent.toFixed(1)),
        loanAmount: Math.max(0, prev.homePrice - clamped),
      }));
    } else if (name === 'homePrice') {
      const safePrice = Math.max(0, numValue);
      const newDownPayment = (safePrice * formData.downPaymentPercent) / 100;
      setFormData((prev) => ({
        ...prev,
        homePrice: safePrice,
        downPayment: newDownPayment,
        loanAmount: Math.max(0, safePrice - newDownPayment),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: numValue,
      }));
    }
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);

  const totalInterest = amortization.reduce(
    (sum, year) => sum + year.interest,
    0,
  );

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <PageHero
        imageId="hero-mortgage"
        eyebrow={`Payment & Ownership Modeling · ${BUSINESS.gbpTitle}`}
        title="Summerlin West Luxury Mortgage & HOA Calculator"
        subtitle="Estimate monthly principal, interest, Clark County property taxes, insurance, and Summerlin master/sub-HOA dues before you tour."
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14">
        {/* Interactive Calculator Grid */}
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Inputs */}
          <section className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md md:p-8">
            <h2 className="mb-2 font-serif text-3xl text-[#0b1226]">
              Configure Your Scenario
            </h2>
            <p className="mb-6 text-xs text-[#475569]">
              Illustrative estimate only—confirm actual rates, Clark County tax
              cap, HOA fees, and special tax bills with your lender and escrow
              officer.
            </p>
            <SectionImage
              imageId="h3-closing-table"
              caption="Model jumbo, conventional, or VA payments alongside Summerlin HOA dues."
              className="mb-6"
            />

            <form className="space-y-5">
              <div>
                <label
                  htmlFor="homePrice"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1226]"
                >
                  Purchase Price ($)
                </label>
                <input
                  type="number"
                  id="homePrice"
                  name="homePrice"
                  value={formData.homePrice}
                  onChange={handleChange}
                  min="100000"
                  max="15000000"
                  step="25000"
                  className="w-full rounded-lg border border-[#c6a769]/45 px-4 py-2.5 text-sm font-semibold text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="downPayment"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1226]"
                  >
                    Down Payment ($)
                  </label>
                  <input
                    type="number"
                    id="downPayment"
                    name="downPayment"
                    value={formData.downPayment}
                    onChange={handleChange}
                    min="0"
                    max={formData.homePrice}
                    step="10000"
                    className="w-full rounded-lg border border-[#c6a769]/45 px-4 py-2.5 text-sm font-semibold text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="downPaymentPercent"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1226]"
                  >
                    Down Payment (%)
                  </label>
                  <input
                    type="number"
                    id="downPaymentPercent"
                    name="downPaymentPercent"
                    value={formData.downPaymentPercent}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    step="1"
                    className="w-full rounded-lg border border-[#c6a769]/45 px-4 py-2.5 text-sm font-semibold text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#faf8f4] p-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8f6c2e]">
                  Estimated Loan Principal
                </span>
                <p className="mt-1 font-serif text-2xl text-[#0b1226]">
                  {formatCurrency(formData.loanAmount)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="interestRate"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1226]"
                  >
                    Interest Rate (%)
                  </label>
                  <input
                    type="number"
                    id="interestRate"
                    name="interestRate"
                    value={formData.interestRate}
                    onChange={handleChange}
                    min="0"
                    max="15"
                    step="0.125"
                    className="w-full rounded-lg border border-[#c6a769]/45 px-4 py-2.5 text-sm font-semibold text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="loanTerm"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#0b1226]"
                  >
                    Loan Term
                  </label>
                  <select
                    id="loanTerm"
                    name="loanTerm"
                    value={formData.loanTerm}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#c6a769]/45 bg-white px-4 py-2.5 text-sm font-semibold text-[#0b1226] focus:border-[#0b1226] focus:outline-none"
                  >
                    <option value={15}>15 Years</option>
                    <option value={20}>20 Years</option>
                    <option value={30}>30 Years</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="propertyTax"
                    className="mb-1.5 block text-xs font-semibold text-[#0b1226]"
                  >
                    Tax (Annual $)
                  </label>
                  <input
                    type="number"
                    id="propertyTax"
                    name="propertyTax"
                    value={formData.propertyTax}
                    onChange={handleChange}
                    min="0"
                    step="250"
                    className="w-full rounded-lg border border-[#c6a769]/45 px-3 py-2 text-sm text-[#0b1226]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="insurance"
                    className="mb-1.5 block text-xs font-semibold text-[#0b1226]"
                  >
                    Insurance (Yr $)
                  </label>
                  <input
                    type="number"
                    id="insurance"
                    name="insurance"
                    value={formData.insurance}
                    onChange={handleChange}
                    min="0"
                    step="100"
                    className="w-full rounded-lg border border-[#c6a769]/45 px-3 py-2 text-sm text-[#0b1226]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hoa"
                    className="mb-1.5 block text-xs font-semibold text-[#0b1226]"
                  >
                    HOA (Mo $)
                  </label>
                  <input
                    type="number"
                    id="hoa"
                    name="hoa"
                    value={formData.hoa}
                    onChange={handleChange}
                    min="0"
                    step="25"
                    className="w-full rounded-lg border border-[#c6a769]/45 px-3 py-2 text-sm text-[#0b1226]"
                  />
                </div>
              </div>
            </form>
          </section>

          {/* Output & Amortization */}
          <div className="space-y-8">
            <section className="rounded-2xl border border-[#c6a769]/40 bg-[#0b1226] p-6 text-white shadow-lg md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8c58e]">
                Estimated Monthly Ownership Cost
              </p>
              <p className="mt-2 font-serif text-4xl text-white md:text-5xl">
                {formatCurrency(monthlyPayment.total)}
                <span className="text-base font-normal text-[#cbd5e1]">
                  {' '}
                  / mo
                </span>
              </p>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#cbd5e1]">Principal &amp; Interest</span>
                  <span className="font-semibold text-white">
                    {formatCurrency(monthlyPayment.principalAndInterest)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#cbd5e1]">Property Tax (Monthly)</span>
                  <span className="font-semibold text-white">
                    {formatCurrency(monthlyPayment.tax)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#cbd5e1]">Homeowners Insurance</span>
                  <span className="font-semibold text-white">
                    {formatCurrency(monthlyPayment.insurance)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#cbd5e1]">Summerlin Master + Sub HOA</span>
                  <span className="font-semibold text-white">
                    {formatCurrency(monthlyPayment.hoa)}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 text-xs">
                <div className="rounded-xl bg-white/10 p-3.5">
                  <span className="text-[#cbd5e1]">Total Interest</span>
                  <p className="mt-1 font-serif text-lg text-[#d8c58e]">
                    {formatCurrency(totalInterest)}
                  </p>
                </div>
                <div className="rounded-xl bg-white/10 p-3.5">
                  <span className="text-[#cbd5e1]">Total Cost (Price + Int)</span>
                  <p className="mt-1 font-serif text-lg text-white">
                    {formatCurrency(formData.homePrice + totalInterest)}
                  </p>
                </div>
              </div>
            </section>

            {/* 10-Year Amortization */}
            <section className="rounded-2xl border border-[#c6a769]/40 bg-white p-6 shadow-md">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-serif text-2xl text-[#0b1226]">
                  10-Year Amortization Preview
                </h3>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#c6a769]/50 px-3 py-1.5 text-xs font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
                >
                  <Printer className="h-3.5 w-3.5 text-[#8f6c2e]" aria-hidden />
                  Print
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-[#c6a769]/35 text-left">
                      <th className="py-2 font-semibold text-[#0b1226]">Year</th>
                      <th className="py-2 text-right font-semibold text-[#0b1226]">
                        Principal
                      </th>
                      <th className="py-2 text-right font-semibold text-[#0b1226]">
                        Interest
                      </th>
                      <th className="py-2 text-right font-semibold text-[#0b1226]">
                        Balance
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {amortization.slice(0, 10).map((row) => (
                      <tr
                        key={row.year}
                        className="border-b border-[#c6a769]/15"
                      >
                        <td className="py-2 font-medium text-[#0b1226]">
                          Year {row.year}
                        </td>
                        <td className="py-2 text-right text-[#334155]">
                          {formatCurrency(row.principal)}
                        </td>
                        <td className="py-2 text-right text-[#475569]">
                          {formatCurrency(row.interest)}
                        </td>
                        <td className="py-2 text-right font-semibold text-[#0b1226]">
                          {formatCurrency(row.balance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>

        {/* Summerlin Cost Guidance */}
        <section className="rounded-2xl border border-[#c6a769]/35 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-6 font-serif text-3xl text-[#0b1226]">
            Budgeting Real Summerlin West Ownership Costs
          </h2>
          <HeadingPhotoGrid
            items={[
              {
                imageId: 'h3-kitchen',
                heading: 'Master + Guard-Gated Sub-HOA Dues',
                text: 'Every Summerlin home carries a master association fee, and guard-gated enclaves add sub-association dues for security, landscaping, and private clubs.',
              },
              {
                imageId: 'service-investment-advisory',
                heading: 'SID / LID Special Assessments',
                text: 'Newer Summerlin West phases may include a twice-a-year special tax bill for roads and utilities. Verify the payoff balance on the listing sheet before offering.',
              },
              {
                imageId: 'h3-consultation',
                heading: 'Preferred Local Jumbo & VA Lenders',
                text: `Call ${BUSINESS.phoneDisplay} for introductions to Las Vegas lenders experienced in Summerlin condos, custom estates, and fast closing timelines.`,
              },
            ]}
          />
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={telHref()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0b1226] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#131e3a]"
            >
              <Phone className="h-4 w-4 text-[#d8c58e]" aria-hidden />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.gbpAppointmentUrl}
              data-calendly-popup="page"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-[#c6a769]/60 px-6 py-3 text-sm font-semibold text-[#0b1226] transition hover:bg-[#faf8f4]"
            >
              Book a Payment &amp; Village Review
            </a>
          </div>
        </section>
      </div>

      <ImageCta
        imageId="h3-entry"
        title="Pair Your Payment Target With Live Summerlin Homes"
        subtitle={`Call ${BUSINESS.phoneDisplay} or view ${BUSINESS.gbpName} on Google.`}
        primary={{ href: '/listings', label: 'Browse Luxury Listings' }}
        secondary={{
          href: gbpProfileHref(),
          label: 'See us on Google',
          external: true,
        }}
      />
    </div>
  );
}
