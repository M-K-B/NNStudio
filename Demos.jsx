import React, { useState } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'

const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' })

function Range({ label, value, set, min, max, step, unit }) {
  return <label className="slider">
    <span>{label} <b>{unit === '£' ? `£${value.toLocaleString('en-GB')}` : `${value}${unit}`}</b></span>
    <input type="range" min={min} max={max} step={step} value={value} onChange={e => set(e.target.valueAsNumber)}/>
  </label>
}

function Debt() {
  const [balance, setBalance] = useState(3000)
  const [apr, setApr] = useState(18)
  const [payment, setPayment] = useState(250)
  let remaining = balance
  let interest = 0
  let months = 0
  // Monthly compounding, with a smaller final payment and no additional borrowing.
  const affordable = payment > balance * apr / 1200
  while (affordable && remaining > 0.00001) {
    const cost = remaining * apr / 1200
    interest += cost
    remaining -= payment - cost
    months++
  }
  return <>
    <div className="readout" aria-live="polite">
      {affordable ? <><strong>{months} {months === 1 ? 'month' : 'months'}</strong>
        {pounds.format(interest)} interest · {pounds.format(balance + interest)} total</>
        : <>Increase your payment above {pounds.format(balance * apr / 1200)} to start reducing the balance.</>}
    </div>
    <Range label="Balance" min={500} max={15000} step={100} unit="£" value={balance} set={setBalance}/>
    <Range label="Annual interest" min={0} max={36} step={0.5} unit="%" value={apr} set={setApr}/>
    <Range label="Monthly payment" min={50} max={1000} step={25} unit="£" value={payment} set={setPayment}/>
    <small>Estimate using a fixed annual rate divided by 12. No fees or new spending.</small>
  </>
}

const week = [
  ['Monday', 'Walk', 3.4, 6120], ['Tuesday', 'Run', 6.4, 9340],
  ['Wednesday', 'Walk', 2.1, 4580], ['Thursday', 'Run', 5, 8610],
  ['Friday', 'Walk', 1.8, 4110], ['Saturday', 'Run', 7.2, 10320],
  ['Sunday', 'Walk', 2.7, 5210],
]

function ActivityWeek() {
  const [day, setDay] = useState(5)
  const [name, type, distance, steps] = week[day]
  return <>
    <div className="readout" aria-live="polite">
      {name} · {type}<strong>{distance} km</strong>{steps.toLocaleString('en-GB')} steps
    </div>
    <div className="week">
      {week.map(([label, , km], i) => <button key={label} aria-label={label} aria-pressed={day === i} onClick={() => setDay(i)}>
        <span style={{height: `${km * 13}px`}}/>{label.slice(0,3)}
      </button>)}
    </div>
    <small>Weekly distance: {week.reduce((total, row) => total + row[2], 0).toFixed(1)} km · Select a day to see details.</small>
  </>
}

function Plates() {
  const [bar, setBar] = useState(20)
  const [total, setTotal] = useState(105)
  let side = (total - bar) / 2
  const plates = []
  for (const weight of [25, 20, 15, 10, 5, 2.5, 1.25]) {
    while (side >= weight) {
      plates.push(weight)
      side -= weight
    }
  }
  return <>
    <div className="readout" aria-live="polite">
      <strong>{(total - bar) / 2} kg per side</strong>
      {plates.length ? `${plates.join(' + ')} kg` : 'Empty bar'}
    </div>
    <div className="barbell" aria-hidden="true">
      {[...plates].reverse().map((kg, i) => <i key={i} style={{height: 25 + kg * 2}}/>)}
      <b>{bar} kg</b>
      {plates.map((kg, i) => <i key={i} style={{height: 25 + kg * 2}}/>)}
    </div>
    <Range label="Target weight" min={bar} max={250} step={2.5} unit=" kg" value={total} set={setTotal}/>
    <div className="features">Bar weight {[15,20].map(kg => <button key={kg} aria-pressed={bar === kg} onClick={() => {
      setBar(kg)
      setTotal(Math.max(kg, total))
    }}>{kg} kg</button>)}</div>
    <small>Assumes matching plates from 1.25 to 25 kg on each side. Collars excluded.</small>
  </>
}

const foods = [
  ['Chicken breast', 165, 31, 0, 3.6], ['Cooked rice', 130, 2.7, 28, 0.3],
  ['Broccoli', 34, 2.8, 6.6, 0.4], ['Avocado', 160, 2, 8.5, 14.7],
]

function Meal() {
  const [portions, setPortions] = useState([2, 3, 1, 0])
  const [kcal, protein, carbs, fat] = [1,2,3,4].map(col =>
    Math.round(foods.reduce((total, row, i) => total + row[col] * portions[i] / 2, 0)))
  return <>
    <div className="readout" aria-live="polite"><strong>{kcal} kcal</strong>
      {protein} g protein · {carbs} g carbs · {fat} g fat
    </div>
    {foods.map(([name], i) => {
      const change = n => setPortions(values => values.map((v, j) => i === j ? v + n : v))
      return <div className="portion" key={name}>
        <span>{name}</span>
        <button className="circle" disabled={!portions[i]} aria-label={`Less ${name}`} onClick={() => change(-1)}><Minus/></button>
        <b>{portions[i] * 50} g</b>
        <button className="circle" disabled={portions[i] >= 10} aria-label={`More ${name}`} onClick={() => change(1)}><Plus/></button>
      </div>
    })}
    <small>Approximate nutrition values. Adjust portions in 50 g steps.</small>
  </>
}

const demos = {
  rightbudget: ['Debt payoff calculator', Debt],
  hutano: ['Your activity this week', ActivityWeek],
  'lift-log': ['Plate calculator', Plates],
  'cal-note': ['Build a meal', Meal],
}

export default function Demo({ project }) {
  const [title, Interactive] = demos[project.slug]
  const [revision, reset] = useState(0)
  return <section className="demo" id={`/apps/${project.slug}/demo`}>
    <div>
      <div className="label">Interactive demo / {project.name}</div>
      <h2>{title}<span>.</span></h2>
      <p>Try it with sample data. Your changes stay in this browser and reset when you leave the page.</p>
      <button className="reset" onClick={() => reset(revision + 1)}><RotateCcw size={16}/> Reset demo</button>
    </div>
    <div className="instrument"><Interactive key={revision}/></div>
  </section>
}
