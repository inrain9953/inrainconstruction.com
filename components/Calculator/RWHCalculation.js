import { useState } from 'react'
import Link from 'next/link'

/* ---------- Settings you may want to tweak ---------- */

const COEFFICIENT = 0.85 // litres = area (m²) × rainfall (mm) × 0.85

const INDUSTRIAL_FROM = 500 // m² — at or above this the roof counts as Industrial, below it Residential

const INDUSTRIAL_TAG_AT = 1000 // m² — where the "Industrial" patch sits on the slider

const AREA = {
  min: 1,
  max: 1000000,
  sliderMin: 50,
  sliderMax: 5000,
  sliderStep: 10
}

const RAIN = {
  min: 0.25,
  max: 5000,
  sliderMax: 250,
  step: 0.25
}

const TANKER_LITRES = 10000

const BARS = 24

const THUMB_PX = 16

/* ---------- Helpers ---------- */

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))

const isValid = (n, lo) => Number.isFinite(n) && n >= lo

const fmt = (n, digits = 0) =>
  n.toLocaleString('en-IN', {
    maximumFractionDigits: digits
  })

/*
 * Position of a value along the area slider (0–100), and a version that
 * compensates for the slider thumb so markers line up with the handle.
 */

const areaPct = v =>
  ((clamp(v, AREA.sliderMin, AREA.sliderMax) - AREA.sliderMin) /
    (AREA.sliderMax - AREA.sliderMin)) *
  100

const thumbAligned = p => `calc(${p}% + ${(0.5 - p / 100) * THUMB_PX}px)`

/*
 * Keeps a typed value and a numeric value in sync, so people can type freely
 * (even an empty box) while the calculation always uses the last valid number.
 */

function useNumberField (initial, min, max) {
  const [text, setText] = useState(String(initial))
  const [value, setValue] = useState(initial)

  const parsed = parseFloat(text)
  const valid = isValid(parsed, min)

  const commit = v => {
    const next = clamp(v, min, max)

    setValue(next)
    setText(String(next))
  }

  const onText = raw => {
    setText(raw)

    const p = parseFloat(raw)

    if (isValid(p, min)) {
      setValue(Math.min(p, max))
    }
  }

  const onBlur = () => commit(valid ? parsed : value)

  return {
    text,
    value,
    valid,
    commit,
    onText,
    onBlur
  }
}

/* ---------- Small pieces ---------- */

function NumberField ({ id, label, unit, field, min, max, step, errorText }) {
  return (
    <div>
      <label htmlFor={id} className='text-sm font-semibold text-slate-700'>
        {label}
      </label>

      <div
        className={`mt-2 flex items-center rounded-2xl border bg-white px-4 py-2 transition-all ${
          field.valid
            ? 'border-slate-200 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-100'
            : 'border-rose-400 focus-within:ring-4 focus-within:ring-rose-100'
        }`}
      >
        <input
          id={id}
          type='number'
          inputMode='decimal'
          min={min}
          max={max}
          step={step}
          value={field.text}
          onChange={e => field.onText(e.target.value)}
          onBlur={field.onBlur}
          aria-invalid={!field.valid}
          aria-describedby={field.valid ? undefined : `${id}-error`}
          className='w-full bg-transparent text-2xl font-bold text-slate-900 outline-none'
        />

        <span className='ml-3 flex-none rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-semibold text-slate-500'>
          {unit}
        </span>
      </div>

      {!field.valid && (
        <p id={`${id}-error`} className='mt-2 text-sm text-rose-600'>
          {errorText}
        </p>
      )}
    </div>
  )
}

function RainMeter ({ lit }) {
  const heights = [100, 72, 88, 60]

  return (
    <div
      aria-hidden='true'
      className='flex h-14 items-end justify-between gap-1 px-1'
    >
      {Array.from({ length: BARS }, (_, i) => (
        <span
          key={i}
          style={{
            height: `${heights[i % heights.length]}%`
          }}
          className={`w-1.5 rotate-[14deg] rounded-full transition-colors duration-300 motion-reduce:transition-none ${
            i < lit ? 'bg-sky-500' : 'bg-slate-200'
          }`}
        />
      ))}
    </div>
  )
}

/* ---------- Main component ---------- */

export default function RainwaterEstimator () {
  const area = useNumberField(1200, AREA.min, AREA.max)

  const rain = useNumberField(100, RAIN.min, RAIN.max)

  const litres = area.value * rain.value * COEFFICIENT

  const isIndustrial = area.value >= INDUSTRIAL_FROM

  const tagActive = area.value >= INDUSTRIAL_TAG_AT

  const litresText = litres < 100 ? fmt(litres, 2) : fmt(Math.round(litres))

  const lit = Math.round(BARS * clamp(Math.log10(litres + 1) / 9, 0, 1))

  const sliderArea = clamp(area.value, AREA.sliderMin, AREA.sliderMax)

  const sliderRain = clamp(rain.value, RAIN.min, RAIN.sliderMax)

  const tagLeft = thumbAligned(areaPct(INDUSTRIAL_TAG_AT))

  const splitAt = thumbAligned(areaPct(INDUSTRIAL_FROM))

  return (
    <section
      aria-labelledby='rwh-title'
      className='mx-auto w-full max-w-6xl mb-6'
    >
      {/* Main Dashboard */}
      <div className='overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/60'>
        <div className='grid lg:grid-cols-[1.05fr_0.95fr]'>
          {/* ======================================================
              LEFT — RESULT PANEL
          ====================================================== */}

          <div className='relative overflow-hidden bg-slate-950 px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12'>
            {/* Decorative background */}
            <div className='pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl' />

            <div className='pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl' />

            <div className='relative'>
              {/* Header */}
              <div className='flex flex-wrap items-center justify-between gap-3'>
                <div>
                  <h2 className='text-xs font-bold uppercase tracking-[0.2em] text-sky-400'>
                    Rainwater Calculator
                  </h2>

                  <p
                    id='rwh-title'
                    className='mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl'
                  >
                    What your roof could collect
                  </p>
                </div>

                <span
                  className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${
                    isIndustrial
                      ? 'border-indigo-400/30 bg-indigo-500/20 text-indigo-200'
                      : 'border-sky-400/30 bg-sky-500/20 text-sky-200'
                  }`}
                >
                  {isIndustrial ? 'Industrial roof' : 'Residential roof'}
                </span>
              </div>

              {/* Main Result */}
              <div className='mt-5'>
                <p aria-live='polite' className='flex items-end gap-3'>
                  <span className='text-6xl font-bold leading-none tracking-tight text-white'>
                    {litresText}
                  </span>

                  <span className='mb-1 text-sm font-medium text-slate-400'>
                    litres
                  </span>
                </p>

                <p className='mt-3 text-base text-slate-400'>
                  litres of rainwater a year
                </p>
              </div>

              {/* Rain Meter */}
              <div className='mt-5 rounded-2xl border border-white/10 bg-white/5 p-5'>
                <div className='mb-3 flex items-center justify-between'>
                  <span className='text-xs font-semibold uppercase tracking-wider text-slate-400'>
                    Collection potential
                  </span>

                  <span className='text-xs font-semibold text-sky-400'>
                    {fmt(litres / 1000, 1)} KL
                  </span>
                </div>

                <RainMeter lit={lit} />
              </div>

              {/* Statistics */}
              <div className='mt-5 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-white/5'>
                <div className='px-3 py-4 text-center sm:px-5'>
                  <dt className='text-xs text-slate-500'>Kilolitres</dt>

                  <dd className='mt-1 text-lg font-bold text-white'>
                    {fmt(litres / 1000, 1)}
                  </dd>
                </div>

                <div className='border-x border-white/10 px-3 py-4 text-center sm:px-5'>
                  <dt className='text-xs text-slate-500'>Tanker loads</dt>

                  <dd className='mt-1 text-lg font-bold text-white'>
                    {fmt(litres / TANKER_LITRES, 1)}
                  </dd>
                </div>

                <div className='px-3 py-4 text-center sm:px-5'>
                  <dt className='text-xs text-slate-500'>Litres a day</dt>

                  <dd className='mt-1 text-lg font-bold text-white'>
                    {fmt(litres / 365)}
                  </dd>
                </div>
              </div>

              {/* Formula */}
              <div className='mt-5 rounded-2xl border border-sky-400/20 bg-sky-400/10 p-4'>
                <p className='text-xs font-semibold uppercase tracking-wider text-sky-400'>
                  Calculation
                </p>

                <p className='mt-2 text-sm leading-6 text-slate-300'>
                  litres = area (m²) × rainfall (mm) × 0.85
                </p>
              </div>
            </div>
          </div>

          {/* ======================================================
              RIGHT — INPUT PANEL
          ====================================================== */}

          <div className='bg-slate-50 px-6 py-8'>
            <div className='mx-auto max-w-lg'>
              {/* Section heading */}
              <div className='mb-5'>
                <p className='text-xs font-bold uppercase tracking-[0.2em] text-indigo-600'>
                  Project details
                </p>

                <h3 className='mt-2 text-2xl font-bold text-slate-900'>
                  Tell us about your roof
                </h3>
              </div>

              {/* Rooftop Area Card */}
              <div className='rounded-3xl border border-slate-200 bg-white p-5 shadow-sm'>
                <NumberField
                  id='rwh-area'
                  label='Rooftop area'
                  unit='m²'
                  field={area}
                  min={AREA.min}
                  max={AREA.max}
                  step='any'
                  errorText={`Enter an area of at least ${AREA.min} m².`}
                />

                {/* Area Slider */}
                <div className='relative mt-5 pt-8'>
                  {/* Industrial patch pinned to the slider */}
                  <span
                    style={{ left: tagLeft }}
                    className={`absolute top-0 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-1 text-xs font-semibold transition-colors motion-reduce:transition-none ${
                      tagActive
                        ? 'bg-indigo-600 text-white'
                        : 'border border-indigo-300 bg-white text-indigo-700'
                    }`}
                  >
                    Industrial
                  </span>

                  <span
                    aria-hidden='true'
                    style={{ left: tagLeft }}
                    className={`absolute top-[29px] h-2.5 w-px -translate-x-1/2 ${
                      tagActive ? 'bg-indigo-600' : 'bg-indigo-300'
                    }`}
                  />

                  <input
                    type='range'
                    aria-label='Rooftop area slider'
                    aria-valuetext={`${fmt(sliderArea)} square metres, ${
                      isIndustrial ? 'industrial' : 'residential'
                    }`}
                    min={AREA.sliderMin}
                    max={AREA.sliderMax}
                    step={AREA.sliderStep}
                    value={sliderArea}
                    onChange={e => area.commit(+e.target.value)}
                    className='block w-full accent-indigo-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500'
                  />

                  {/* Zone strip */}
                  <div
                    aria-hidden='true'
                    className='relative mt-2 h-2 overflow-hidden rounded-full bg-indigo-200'
                  >
                    <div
                      style={{ width: splitAt }}
                      className='h-full bg-sky-300'
                    />
                  </div>

                  <div
                    aria-hidden='true'
                    className='mt-2 flex justify-between gap-4 text-xs text-slate-500'
                  >
                    <span>
                      {fmt(AREA.sliderMin)} m² · Residential below{' '}
                      {fmt(INDUSTRIAL_FROM)}
                    </span>

                    <span>{fmt(AREA.sliderMax)} m²</span>
                  </div>
                </div>
              </div>

              {/* Annual Rainfall Card */}
              <div className='mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm'>
                <NumberField
                  id='rwh-rain'
                  label='Annual rainfall'
                  unit='mm'
                  field={rain}
                  min={RAIN.min}
                  max={RAIN.max}
                  step={RAIN.step}
                  errorText={`Enter at least ${RAIN.min} mm.`}
                />

                <input
                  type='range'
                  aria-label='Annual rainfall slider'
                  aria-valuetext={`${fmt(sliderRain, 2)} millimetres`}
                  min={RAIN.min}
                  max={RAIN.sliderMax}
                  step={RAIN.step}
                  value={sliderRain}
                  onChange={e => rain.commit(+e.target.value)}
                  className='mt-6 block w-full accent-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500'
                />

                <div className='mt-2 flex justify-between text-xs text-slate-500'>
                  <span>{RAIN.min} mm</span>

                  <span>{fmt(RAIN.sliderMax)} mm</span>
                </div>
              </div>

              {/* Consultation */}
              <div className='mt-5 rounded-3xl border border-sky-100 bg-sky-50 p-5'>
                <p className='text-sm leading-6 text-slate-600'>
                  For any assistance, contact us for{' '}
                  <bold className='font-semibold text-red-600 animate-pulse'>
                    Free Consultation
                  </bold>
                  . Our experts will help you to design the best{' '}
                  <Link
                    href='/rainwater-harvesting-system'
                    target='_blank'
                    className='font-semibold text-sky-600 underline decoration-sky-300 underline-offset-2 hover:text-sky-700'
                  >
                    Rainwater Harvesting System
                  </Link>{' '}
                  for your project.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
