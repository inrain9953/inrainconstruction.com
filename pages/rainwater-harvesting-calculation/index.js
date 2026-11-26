import RainwaterEstimator from '@/components/Calculator/RWHCalculation'
import { Footer } from '@/components/Footer/Footer'
import { Navbar } from '@/components/Navbar/Navbar'
import PopUp from '@/components/popup'
import Head from 'next/head'
import React from 'react'

export default function RainwaterHarvestingCalculation () {
  const title = 'Rainwater Harvesting Calculation | InRain® Construction'
  const desc =
    'Calculate the amount of rainwater you can harvest from your roof with our easy-to-use calculator. Enter your roof area and local rainfall to find out how much water you can save.'
  const keyword =
    'rainwater harvesting calculator, rainwater harvesting calculation, rainwater harvesting company, Rainwater Harvesting System Services in India'
  const canonical =
    'https://www.inrainconstruction.com/rainwater-harvesting-calculation'
  const ogUrl = 'https://www.inrainconstruction.com/rainwater-harvesting-calculation'
  const ogTitle = 'Rainwater Harvesting Calculation | InRain® Construction'
  const ogDescription =
    'Calculate the amount of rainwater you can harvest from your roof with our easy-to-use calculator. Enter your roof area and local rainfall to find out how much water you can save.'
  const twittertitle =
    'Rainwater Harvesting Calculation | InRain® Construction'
  const twitterdescription =
    'Calculate the amount of rainwater you can harvest from your roof with our easy-to-use calculator. Enter your roof area and local rainfall to find out how much water you can save.'

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charset='UTF-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta name='robots' content='index, follow' />
        <meta property='og:type' content='website' />
        <meta property='og:locale' content='en_US' />
        <meta name='description' content={desc} />
        <meta name='keywords' content={keyword} />
        <link rel='canonical' href={canonical} />
        <meta property='og:title' content={ogTitle} />
        <meta property='og:description' content={ogDescription} />
        <meta property='og:url' content={ogUrl} />
        <meta name='twitter:title' content={twittertitle} />
        <meta name='twitter:description' content={twitterdescription} />
        <meta
          property='og:site_name'
          content='InRain® Construction Pvt. Ltd.'
        />
        <meta
          name='google-site-verification'
          content='Vger2ATzpz22dMQGSECVrk-fiHzoT9KVObqb1m9k3HA'
        />
      </Head>
      <Navbar />
      <PopUp />
      <main className='min-h-screen bg-slate-50'>
        {/* Hero */}
        <section className='relative overflow-hidden bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-800'>
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_35%)]' />

          <div className='relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8'>
            <div className='max-w-4xl'>
              <span className='inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm'>
                InRain® Construction Pvt. Ltd.
              </span>

              <h1 className='mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl'>
                Rainwater Harvesting Calculation
              </h1>

              <p className='mt-6 max-w-3xl text-base leading-8 text-blue-100 md:text-lg'>
                Rainwater harvesting (RWH) calculations ensure that a rainwater
                harvesting system is designed to meet water demand during dry
                periods while making efficient use of local rainfall.
              </p>
            </div>
          </div>
        </section>

        {/* Article */}
        <article className='mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8'>
          <div className='rounded-2xl border border-slate-200 bg-white px-5 py-8 shadow-sm sm:px-8 md:px-10 lg:px-12'>
            <RainwaterEstimator />
            {/* Executive Summary */}
            <div className='mb-12 rounded-xl border-l-4 border-cyan-600 bg-cyan-50 p-5 sm:p-6'>
              <p className='text-base leading-8 text-slate-700'>
                <strong className='font-semibold text-slate-900'>
                  Executive Summary:
                </strong>{' '}
                Rainwater harvesting (RWH) calculations ensure that a rainwater
                harvesting system is designed to meet water demand during dry
                periods while making efficient use of local rainfall. This
                report explains the purpose of these calculations and presents
                the basic formulas and variables involved. It describes how to
                obtain rainfall data and measure catchment area, and it lists
                typical <em>runoff coefficients</em> (the fraction of rain that
                actually runs off) for common surfaces. The concept of{' '}
                <em>collection efficiency</em> (accounting for system losses) is
                defined. We then explain how to size storage tanks: in
                particular, planning storage to cover the longest expected dry
                spell. Methods for estimating water demand (household use and
                irrigation) are outlined, and two worked examples (a family home
                and a small school with a garden) illustrate step-by-step
                calculations with units and assumptions. Factors that reduce
                actual harvest (evaporation, first‐flush diversion, leaks,
                clogged gutters) are discussed, and practical design issues
                (tank materials, filters, overflow, maintenance, regulations,
                costs, and monitoring) are summarized. Tables provide typical
                runoff coefficients and example data, and a simple flowchart
                shows the rainwater harvesting process. All points are supported
                by authoritative sources.
              </p>
            </div>

            {/* Purpose */}
            <SectionHeading>Purpose of RWH Calculations</SectionHeading>

            <Paragraph>
              Calculating rainwater harvesting potential is vital to{' '}
              <strong>plan an effective system</strong>. Good planning ensures
              the storage tank and catchment system are neither undersized
              (causing dry taps) nor vastly oversized (unnecessary cost). As one
              guide notes, poor planning “leads to undersized storage tanks,
              overflowing gutters during heavy rain, and dry taps during dry
              spells”. Thus, early in the design process one should answer three
              key questions: <strong>How much rain falls here?</strong>{' '}
              <strong>How large is the catchment area?</strong>{' '}
              <strong>How much water is needed by the users?</strong>. The
              answers shape every component of the system (roof area, tank size,
              and usage). In short, the goal of RWH calculations is to balance{' '}
              <em>supply</em> (rain captured) against <em>demand</em> (user
              needs) so that harvested rain reliably meets water needs through
              dry periods.
            </Paragraph>

            {/* Basic Formula */}
            <SectionHeading>Basic Formula and Variables</SectionHeading>

            <Paragraph>
              The core formula for estimating harvested rainwater volume is:
            </Paragraph>

            <div className='my-6 space-y-4'>
              <FormulaCard>
                <strong>Metric:</strong> <em>Volume (liters)</em> ={' '}
                <em>Rainfall depth (mm)</em> × <em>Catchment area (m²)</em> ×{' '}
                <em>Runoff coefficient (dimensionless)</em>.
              </FormulaCard>

              <FormulaCard>
                <strong>Imperial:</strong> <em>Volume (gallons)</em> ={' '}
                <em>Rainfall (inches)</em> × <em>Catchment area (ft²)</em> ×
                0.623 (gal per ft²·in) × <em>Runoff coefficient</em>.
              </FormulaCard>
            </div>

            <Paragraph>
              Here, <strong>rainfall depth</strong> is usually the total
              precipitation over a period (e.g. annual mm),{' '}
              <strong>catchment area</strong> is the horizontal area of the
              collection surface, and the <strong>runoff coefficient</strong>{' '}
              (C) accounts for losses on the roof. (For example, 1 mm of rain on
              1 m² yields 1 L; 1 inch on 1 ft² yields ~0.623 gallons.) A clear
              statement of the formula is:
            </Paragraph>

            <blockquote className='my-6 rounded-r-xl border-l-4 border-cyan-600 bg-slate-50 px-5 py-4 text-lg font-medium text-slate-800'>
              <em>Collectible Volume</em> = <em>Rainfall</em> ×{' '}
              <em>Catchment Area</em> × <em>Runoff Coefficient</em>.
            </blockquote>

            <Paragraph>
              As an example using metric units: 50 mm of rain on a 100 m² roof
              with C=0.85 gives{' '}
              <InlineFormula>0.050 m × 100 m² × 0.85 = 4.25 m³</InlineFormula>{' '}
              (4,250 L). In English units, one can remember that 1″ on 1,000 ft²
              yields about 623 gallons (and with C=1.0), so multiply area by
              inches by 0.623. In practice the <em>runoff coefficient</em> (or{' '}
              <em>collection efficiency</em>) is less than 1, because some rain
              is absorbed or evaporated before reaching the tank.
            </Paragraph>

            <Paragraph>
              The <strong>runoff coefficient (C)</strong> reflects the fraction
              of rainfall that actually runs off the catchment. It varies by
              surface: for smooth, hard roofs C is high (~0.9), but rough or
              porous surfaces have lower C. Once the runoff volume reaches the
              gutter, <em>collection efficiency</em> may further reduce yield
              due to system losses (overflow during heavy rain, evaporation in
              pipes, first-flush diversion, etc.). In practice, designers use an
              overall collection efficiency of roughly 75–95%. For example,
              metal roofs tend to shed ~95% of rain (losing ~5% to surface
              wetting), while asphalt shingles or concrete roofs may lose ~10%
              (C≈0.90). Very rough surfaces like gravel or tar-and-gravel roofs
              can retain 15–20% of rain (C≈0.80). Table 1 (below) gives typical
              values:
            </Paragraph>

            {/* Table */}
            <div className='my-8 overflow-x-auto rounded-xl border border-slate-200'>
              <table className='w-full min-w-[600px] border-collapse text-left text-sm'>
                <thead className='bg-slate-900 text-white'>
                  <tr>
                    <th className='px-5 py-4 font-semibold'>
                      Roof or Surface Type
                    </th>
                    <th className='px-5 py-4 font-semibold'>
                      Runoff Coefficient (approx.)
                    </th>
                  </tr>
                </thead>

                <tbody className='divide-y divide-slate-200'>
                  <TableRow
                    left='Smooth metal (steel/tin)'
                    right='0.90 – 0.95'
                  />
                  <TableRow left='Glazed ceramic tile' right='0.85 – 0.90' />
                  <TableRow left='Concrete tile' right='0.75 – 0.85' />
                  <TableRow left='Asphalt shingle' right='0.70 – 0.80' />
                  <TableRow left='Green (vegetated) roof' right='0.10 – 0.30' />
                  <TableRow
                    left='Gravel or flat gravel-topped roof'
                    right='0.40 – 0.60'
                  />
                </tbody>
              </table>
            </div>

            <p className='mb-8 text-sm italic leading-7 text-slate-500'>
              Table 1: Typical runoff coefficients for common roofing materials
              and surfaces. Values are based on empirical data. Use lower end of
              range for conservative design.
            </p>

            {/* Rainfall Data */}
            <SectionHeading>
              Rainfall Data (Obtaining and Interpreting)
            </SectionHeading>

            <Paragraph>
              Accurate rainfall data is the foundation of the calculation. Use
              historical records from a nearby weather station or meteorological
              service. (For example, national agencies or NOAA/NCEI provide
              30-year normals for many locations.) If site-specific data is
              lacking, a simple rain gauge can be installed to measure local
              storms. Rainfall varies seasonally and year-to-year, so planners
              often use multi-year averages or design storms. One guideline is
              to use recent climate data (since climate patterns are shifting),
              and to consider both average and worst-case seasonal deficits. In
              a monsoon climate, for instance, most rain may fall in a few wet
              months and almost none in the dry season. Plotting monthly
              averages of rainfall against usage helps size tanks so demand is
              met during the dry months.
            </Paragraph>

            {/* Catchment */}
            <SectionHeading>Catchment Area Measurement</SectionHeading>

            <Paragraph>
              The <strong>catchment area</strong> is the area that collects rain
              – typically the roof of a building. It is measured as the
              horizontal <em>footprint</em> of the roof at the drip line. For a
              rectangular or square roof, simply multiply length by width. (Roof
              slope does <em>not</em> change this horizontal area; rainfall is
              measured vertically..) If the roof is an L-shape or triangle,
              divide it into sections (rectangles, triangles, etc.) and sum
              their areas. For example, a triangular gable end has area = (base
              × height)/2. In general, careful measurement or architectural
              plans will give the roof’s total plan area{' '}
              <InlineFormula>A</InlineFormula> in square meters (or square
              feet), which is used in the yield formula.
            </Paragraph>

            {/* Collection Efficiency */}
            <SectionHeading>Collection Efficiency and Losses</SectionHeading>

            <Paragraph>
              Even after runoff from the roof is calculated by C, further losses
              can occur. <strong>Collection efficiency</strong> (sometimes
              called system efficiency) includes:
            </Paragraph>

            <BulletList>
              <li>
                <strong>First-flush diversion:</strong> The initial runoff can
                carry dust, leaves, bird droppings and other contaminants from
                the roof. A <em>first-flush diverter</em> is often used to
                discard this “dirty” volume. A common rule-of-thumb is to divert
                about <strong>40–80 liters per 100 m²</strong> of roof for each
                rain event (roughly 1–2 gallons per 100 ft²). This amount is
                removed <em>before</em> water enters the tank. For example, one
                design practice is to divert about 4 liters for every 10 m² of
                roof. The diverter simply stores or flushes out the first flush
                of rain, improving water quality at the cost of that volume.
              </li>

              <li>
                <strong>Filtration:</strong> Even after first-flush, rainwater
                usually benefits from screens or filters. Fine mesh screens on
                the tank inlet and overflow keep out leaves, insects, and
                debris. For potable or laundry water, finer treatment (sediment
                filters, UV or chlorine) is needed. (For simple irrigation or
                flushing, a coarse screen may suffice.)
              </li>

              <li>
                <strong>Evaporation:</strong> In hot dry climates, evaporation
                can significantly reduce yield. Water in an open or shallow tank
                will evaporate; meanwhile, wet gutters or roof surfaces can lose
                water between storms. Designers assume some evaporation loss
                (often built into the ~75–95% efficiency) and may cover tanks or
                locate them in shade.
              </li>

              <li>
                <strong>Gutter/downpipe losses:</strong> Spillage during heavy
                rain, leftover water in gutters, or clogged pipes reduce
                effective harvest. Clean gutters and downpipes are essential,
                and oversized downpipes can help handle intense storms.
              </li>

              <li>
                <strong>Other losses:</strong> Overflows not captured by the
                tank (if tank fills and excess water goes away), leaks in pipes,
                or infiltration in earthen catchments can all reduce what is
                collected.
              </li>
            </BulletList>

            <Paragraph>
              In summary, it is best to assume the collection efficiency (roof
              run‐off times system efficiency) in the range of about{' '}
              <strong>0.75–0.95</strong> depending on conditions, and include a
              first-flush diversion in the design.
            </Paragraph>

            {/* Storage */}
            <SectionHeading>Storage Capacity Sizing</SectionHeading>

            <Paragraph>
              The storage tank must be large enough to bridge dry periods. A
              practical approach is to size the tank to meet water{' '}
              <strong>demand during the longest expected dry spell</strong>{' '}
              (i.e. the interval of little rain). In other words, calculate how
              much water will be needed in the worst-case drought and ensure the
              tank can supply it (given that it is full at the start of the dry
              season).
            </Paragraph>

            <Paragraph>
              For example, Lancaster’s formula for a household relying primarily
              on harvested rain is:
            </Paragraph>

            <FormulaBlock>
              Tank size (gal) = (people) × (gal/person/day) × (dry days)
            </FormulaBlock>

            <Paragraph>
              . In the worked example he gives, 3 people using 50 gal/day each
              during a 140-day dry season need 3×50×140=21,000 gal. (If that
              storage or catchment seems impractical, the household could reduce
              consumption or supplement with other sources.)
            </Paragraph>

            <Paragraph>Likewise, in metric units one would size:</Paragraph>

            <FormulaBlock>
              Tank volume (L) = (population) × (L/person/day) × (dry spell in
              days).
            </FormulaBlock>

            <Paragraph>
              For example, 4 people at 100 L/day for 120 days would require
              4×100×120 = 48,000 L of storage. This method yields a{' '}
              <em>ballpark minimum</em> tank size. (It assumes the tank starts
              full at the dry season. In practice the catchment area must be
              large enough to fill the tank by the end of the rainy season.)
            </Paragraph>

            <Paragraph>
              A simpler rule is:{' '}
              <strong>
                size storage to cover the longest expected drought
              </strong>
              . We also note that elevating the tank provides pressure: each
              foot of elevation gives ~0.43 psi of gravity pressure. For
              example, an 8 ft tall cistern yields about 3.4 psi at its bottom
              outlet, which can drive simple gravity-fed irrigation.
            </Paragraph>

            {/* Demand */}
            <SectionHeading>Demand Estimation</SectionHeading>

            <Paragraph>
              <strong>Domestic demand:</strong> Estimate per-capita use using
              local standards. In India, for instance, urban design water supply
              is often taken as{' '}
              <strong>135 liters per capita per day (lpcd)</strong>; for rural
              areas a baseline of ~55 lpcd is used. (These include all household
              uses: drinking, bathing, laundry, etc.) If designing for water
              conservation, one might plan only for non-potable uses like toilet
              flushing or gardening; in that case use the smaller of full-use
              (e.g. 100–150 lpcd) or targeted end-use (e.g. 30–50 lpcd for
              flushing) as appropriate. Multiply lpcd by number of people and by
              days to get annual or seasonal demand.
            </Paragraph>

            <Paragraph>
              <strong>Irrigation demand:</strong> For gardens or landscaping,
              water needs are often expressed in millimeters per period. A
              common guideline is ~1 inch per week of water for lawns or
              vegetable gardens (≈25 mm/week, or ~100 mm/month). In metric
              terms, 100 mm of water on 1 m² is 100 L. Thus a 50 m² garden at
              100 mm/month uses 5,000 L per month. Seasonal variation is
              important: irrigation may be zero during the rainy season and high
              in the dry months. For instance, a 100 m² garden needing 500 mm
              total over the dry season would need 50,000 L. (This can be
              compared to harvested supply.)
            </Paragraph>

            <Paragraph>
              <strong>Example seasonal calculation:</strong> Suppose a small
              school has a 100 m² garden needing 50 mm of water each month for 5
              dry months. Monthly irrigation = 100×50=5,000 L, so dry-season
              irrigation = 25,000 L. Meanwhile the school building may use ~30
              L/day per person for toilet flushing (which is a common assumption
              for non-potable use). If 50 students and staff use RWH toilets for
              200 school days, total toilet demand = 55×30×200 ≈ 330,000 L.
              Clearly in that case irrigation (25,000 L) is modest compared to
              toilet use.
            </Paragraph>

            <Paragraph>
              <em>Seasonality:</em> Rainfall and demand rarely coincide. In many
              climates, <em>supply</em> is concentrated in wet months while{' '}
              <em>demand</em> (especially irrigation) peaks in dry months.
              Designers should not size systems on annual averages alone.
              Plotting monthly rainfall versus monthly use often shows deficits
              in dry months. Larger tanks improve reliability: one study found
              that a small tank covered only ~34% of irrigation demand, whereas
              a much larger tank met 100%. In practice, systems may be designed
              to <strong>supplement</strong> (not completely replace) municipal
              or well water: even covering toilet flushing and irrigation partly
              can yield big savings on potable supply.
            </Paragraph>

            {/* Worked Examples */}
            <SectionHeading>Worked Examples</SectionHeading>

            <Example title='Example 1 – Domestic Home:'>
              <p className='mb-5 text-slate-700'>
                <em>Assumptions:</em> 4 people, 2-storey house, roof area 100
                m², annual rainfall 600 mm, runoff coefficient C=0.85 (e.g. tile
                roof). Each person uses 135 L/day (urban standard).
              </p>

              <NumberedList>
                <li>
                  <strong>Calculate gross rain volume:</strong> Vgross = 600 mm
                  × 100 m² = 60,000 L (since 1 mm on 1 m² =1 L).
                </li>

                <li>
                  <strong>Apply runoff coefficient:</strong> Vharvest = 60,000 L
                  × 0.85 = 51,000 L per year. This is the{' '}
                  <em>annual harvestable volume</em>.
                </li>

                <li>
                  <strong>Estimate demand:</strong> Total annual demand = 4×135
                  L/day × 365 = 197,100 L. Even if only toilets/laundry are
                  supplied (say 30 L/day/person), demand = 4×30×365 = 43,800 L.
                </li>

                <li>
                  <strong>Compare supply vs demand:</strong> 51,000 L of
                  rainwater can cover the smaller demand (≈43,800 L) comfortably
                  and provides a buffer; as a fraction of full demand it is
                  ~26%. This shows RWH could meaningfully supply toilet and
                  laundry needs in this scenario.
                </li>

                <li>
                  <strong>Tank sizing (dry-season method):</strong> Suppose the
                  region’s longest dry spell is 120 days. If this family planned
                  to meet its 135 L/day/person (540 L/day) entirely from
                  rainwater, they would need storage ≈ 540 L/day × 120 d =
                  64,800 L. The calculated harvest (51,000 L) falls short of
                  that; but if only non-potable uses (30 L/p/d) are considered,
                  storage needed is only 120 d × 4×30 = 14,400 L, which is well
                  below the 51 m³ potential.
                </li>
              </NumberedList>
            </Example>

            <Example title='Example 2 – Small School with Garden:'>
              <p className='mb-5 text-slate-700'>
                <em>Assumptions:</em> School roof area 200 m² (concrete tile,
                C≈0.9), annual rainfall 600 mm. There are 50 users, each using
                ~30 L/day for toilet flushing on 200 school days/year. The
                school also has a 100 m² garden; assume irrigation need ~100 mm
                per month for 6 dry months (total 600 mm).
              </p>

              <NumberedList>
                <li>
                  <strong>Harvestable volume:</strong> Vharvest = 600 mm × 200
                  m² × 0.90 = 108,000 L/year.
                </li>

                <li>
                  <strong>Garden demand:</strong> Dry-season irrigation = 100 m²
                  × 600 mm = 100 m² × 600 L/m² = 60,000 L.
                </li>

                <li>
                  <strong>Flushing demand:</strong> 55 people × 30 L/day × 200
                  days ≈ 330,000 L.
                </li>

                <li>
                  <strong>Compare:</strong> The harvest (108,000 L) easily
                  covers the 60,000 L garden need (giving ~180% coverage), but
                  covers only about 33% of the toilet flushing demand. Thus, one
                  might dedicate the rainwater to irrigation and supplement
                  toilets from elsewhere. If instead only irrigation were the
                  target, a 108,000 L tank would provide surplus; if the goal
                  was to cover all flushing, a much larger system would be
                  needed.
                </li>
              </NumberedList>
            </Example>

            <Paragraph>
              Each step above shows how to use the formula with consistent units
              and defined assumptions. (Always note assumptions like efficiency,
              consumption rates, and dry period.) These examples illustrate the
              calculation process.
            </Paragraph>

            {/* Factors */}
            <SectionHeading>Factors Affecting Yield</SectionHeading>

            <Paragraph>
              Several factors can reduce the <em>actual</em> amount of water
              harvested versus the ideal calculation:
            </Paragraph>

            <BulletList>
              <li>
                <strong>Evaporation:</strong> Stored water in an open or
                unshaded tank can evaporate. In very hot climates, yearly losses
                from evaporation (and transpiration from any floating
                vegetation) can be significant. Designers often use deeper or
                underground tanks to mitigate this. (One guide notes that
                evaporation “can account for a notable share of potential
                harvest” in hot, dry climates.)
              </li>

              <li>
                <strong>First-flush volume:</strong> As noted, the initial
                runoff is discarded. If not accounted for, this reduces
                long-term yield. Always subtract the volume diverted by the
                first-flush device from gross run-off for sizing purposes.
              </li>

              <li>
                <strong>System losses:</strong> Clogged gutters or filters,
                leaks, and overflow in heavy storms all reduce collection. For
                example, water remaining in gutters after rain, or water
                splashing past downpipes in a cloudburst, will not reach the
                tank. Regular maintenance is key: experts recommend inspecting
                and cleaning leaf filters and downspout screens every 2–6
                months.
              </li>

              <li>
                <strong>Variable roof conditions:</strong> A weathered or dirty
                roof will absorb more water than a clean new one. Moss, leaves
                or dust can lower the effective runoff coefficient by 0.05–0.15.
                Flat roofs hold water longer (raising evaporation) than steep
                ones.
              </li>

              <li>
                <strong>Climate variability:</strong> In arid regions, some
                years have extremely low rainfall. Using only the long-term
                average can underestimate risk. One should design for a low
                percentile rainfall (or check multi-year data) to avoid running
                dry in bad years.
              </li>
            </BulletList>

            <Paragraph>
              In short, calculated harvest is a theoretical maximum. Real
              systems will capture somewhat less unless carefully maintained and
              conservatively designed.
            </Paragraph>

            {/* Practical */}
            <SectionHeading>Practical Design Considerations</SectionHeading>

            <Paragraph>
              Beyond the pure calculations, these practical issues should guide
              the design:
            </Paragraph>

            <BulletList>
              <li>
                <strong>Tank material and placement:</strong> Common tank
                materials are plastic (polyethylene), fiberglass, steel, or
                concrete. Each has trade-offs: plastic tanks are inexpensive and
                corrosion-resistant but can be damaged by UV or not suitable for
                underground use. Concrete tanks (often pre-cast or in-situ) are
                durable and can be buried, but are heavy and costly. Galvanized
                steel tanks are strong and light but can rust if uncoated.
                Elevated (above-ground) tanks are easier to install and inspect,
                and they provide gravity pressure. Buried or shaded tanks
                minimize heat gain and algae growth, reducing evaporation loss.
              </li>

              <li>
                <strong>Filtration:</strong> In addition to roof debris screens,
                provisions should be made to treat stored water for its intended
                use. At minimum, all inlets/outlets should have fine-mesh
                screens. For potable use, include sediment filters, UV or
                chlorination. Even for rainwater toilet use, simple chlorination
                or UV is advisable to meet health regulations.
              </li>

              <li>
                <strong>Overflow design:</strong> A properly sized overflow
                outlet is essential. It should safely discharge excess rainwater
                away from the tank and building when the tank is full. Often it
                is plumbed to a storm drain or infiltration area. Avoid flooding
                or allowing the overflow to back up under the house.
              </li>

              <li>
                <strong>Regulations and codes:</strong> Check local building and
                plumbing codes. Some regions have standards for rainwater
                harvesting systems (for example, ICC-805 in the USA, CSA B805 in
                Canada). In many places, harvested water can only be used for
                non-potable purposes unless additional treatment is certified.
                There may also be incentives or rebates for RWH installation.
                (Where codes are silent, it is still important to ensure, e.g.,
                that the tank is vented and overflow does not contaminate public
                water.)
              </li>

              <li>
                <strong>Cost and sizing trade-offs:</strong> Storage tanks can
                be expensive (e.g. roughly $2–5 per gallon of capacity,
                depending on material). Often one must compromise between ideal
                sizing and budget. A useful approach is to calculate the minimum
                necessary volume to meet most of the demand, then assess how
                much yield that will require. For example, if a very large tank
                is needed to meet 100% of a dry-season demand, it might be more
                cost-effective to install a smaller tank that covers key uses
                (like irrigation only) and leave the rest to mains supply. A
                life-cycle cost analysis (including installation, maintenance,
                and water savings) can guide decisions.
              </li>

              <li>
                <strong>Monitoring:</strong> In larger systems, consider adding
                instruments: a water level gauge in the tank, or a flow meter on
                the outlet, can help track system performance. Monitoring how
                much rainfall falls and how much is collected over time allows
                you to compare with the design estimate and adjust operations
                (or detect leaks) as needed.
              </li>

              <li>
                <strong>Maintenance access:</strong> Design features like
                clean-out valves on the tank, removable gutter filters, and
                easy-to-open first-flush units are crucial for long-term
                performance. Experts stress that even the best-designed system
                will fail if gutters or filters are never cleaned. For example,
                a best practice is to inspect and clean gutters and the
                first-flush diverter at least twice a year.
              </li>
            </BulletList>

            {/* Flowchart */}
            <SectionHeading>Process Flowchart</SectionHeading>

            <div className='my-8 overflow-x-auto rounded-2xl border border-slate-200 bg-slate-950 p-6 sm:p-8'>
              <div className='mx-auto flex min-w-[700px] flex-col items-center'>
                <FlowNode label='Rainfall' />

                <FlowArrow />

                <FlowNode label='Roof Catchment Surface' />

                <FlowArrow />

                <FlowNode label='Gutors & Downpipes' />

                <FlowArrow />

                <FlowNode label='First-Flush Device (diverts initial runoff)' />

                <FlowArrow />

                <FlowNode label='Filtration (screening)' />

                <FlowArrow />

                <FlowNode label='Storage Tank' />

                <div className='mt-5 grid grid-cols-3 gap-4'>
                  <FlowBranch label='Usage (toilet flush, irrigation, etc.)' />
                  <FlowBranch label='Overflow outlet' />
                  <FlowBranch label='Monitoring devices' />
                </div>
              </div>
            </div>

            <p className='mb-10 text-sm italic leading-7 text-slate-500'>
              Figure: Simplified flow of water in a rooftop rainwater harvesting
              system.
            </p>

            {/* Summary */}
            <SectionHeading>Summary</SectionHeading>

            <Paragraph>
              Rainwater harvesting calculations tie together rainfall data,
              catchment area, and demand to size a system that meets user needs.
              The key formula (<em>harvest = rainfall × area × coefficient</em>)
              quantifies the supply, while household or irrigation needs are
              estimated from per-person or per-area usage rates. Conservative
              design must factor in losses (evaporation, first-flush,
              inefficiencies) and ensure enough storage for the longest dry
              spell. Two example calculations (above) show how to carry out the
              math. In practice, one rarely meets 100% of all demand – but even
              partial harvesting can greatly reduce dependence on other water
              sources and lower costs and pressure on mains supply. With good
              planning, appropriate materials (tanks, filters, gutters), and
              regular maintenance, a rainwater harvesting system can be a
              reliable supplement (or in some cases a primary source) of water
              for homes, schools, farms, and businesses.
            </Paragraph>

            {/* Sources */}
            <div className='mt-12 border-t border-slate-200 pt-8'>
              <p className='text-sm leading-7 text-slate-600'>
                <strong className='font-semibold text-slate-900'>
                  Sources:
                </strong>{' '}
                Official manuals and academic studies were used to compile this
                guidance. Key references include rainwater harvesting design
                guides, engineering handbooks, and recent research. Where
                appropriate, data and formulas have been drawn from these
                sources and are cited in the text.
              </p>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}

/* -----------------------------------------
   Reusable UI Components
------------------------------------------ */

function SectionHeading ({ children }) {
  return (
    <h2 className='mt-14 mb-6 border-l-4 border-cyan-600 pl-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl'>
      {children}
    </h2>
  )
}

function Paragraph ({ children }) {
  return <p className='mb-6 text-base leading-8 text-slate-700'>{children}</p>
}

function FormulaCard ({ children }) {
  return (
    <div className='rounded-xl border border-slate-200 bg-slate-50 p-5 font-mono text-sm leading-7 text-slate-800 sm:text-base'>
      {children}
    </div>
  )
}

function FormulaBlock ({ children }) {
  return (
    <div className='my-7 overflow-x-auto rounded-xl border border-cyan-200 bg-cyan-50 px-5 py-6 text-center font-mono text-sm font-medium text-slate-900 sm:text-base'>
      {children}
    </div>
  )
}

function InlineFormula ({ children }) {
  return (
    <span className='rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-cyan-800'>
      {children}
    </span>
  )
}

function BulletList ({ children }) {
  return (
    <ul className='mb-7 ml-5 list-disc space-y-5 marker:text-cyan-600'>
      {children}
    </ul>
  )
}

function NumberedList ({ children }) {
  return (
    <ol className='ml-6 list-decimal space-y-5 marker:font-semibold marker:text-cyan-700'>
      {children}
    </ol>
  )
}

function TableRow ({ left, right }) {
  return (
    <tr className='border-b border-slate-200 last:border-0 hover:bg-slate-50'>
      <td className='px-5 py-4 text-slate-700'>{left}</td>
      <td className='px-5 py-4 font-medium text-slate-900'>{right}</td>
    </tr>
  )
}

function Example ({ title, children }) {
  return (
    <div className='my-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7'>
      <h3 className='mb-5 text-xl font-bold text-slate-900'>{title}</h3>

      {children}
    </div>
  )
}

function FlowNode ({ label }) {
  return (
    <div className='w-full max-w-md rounded-xl border border-cyan-400/50 bg-slate-800 px-5 py-3 text-center text-sm font-medium text-white shadow-lg'>
      {label}
    </div>
  )
}

function FlowArrow () {
  return (
    <div className='flex h-10 items-center justify-center text-2xl text-cyan-400'>
      ↓
    </div>
  )
}

function FlowBranch ({ label }) {
  return (
    <div className='relative pt-8'>
      <div className='absolute left-1/2 top-0 h-7 w-px -translate-x-1/2 bg-cyan-400' />

      <div className='rounded-xl border border-cyan-400/50 bg-slate-800 px-4 py-4 text-center text-sm font-medium leading-6 text-white'>
        {label}
      </div>
    </div>
  )
}
