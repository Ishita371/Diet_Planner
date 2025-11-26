import React, { useState } from 'react'

export default function BMIForm({ onSubmit }){
  const [form, setForm] = useState({ height: '', weight: '', exercise:'moderate', dietType:'vegetarian' })

  const submit = () => {
    if(!form.height || !form.weight) return alert('Enter height and weight')
    onSubmit(form)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Tell us about you</h2>
      <input placeholder="Height (cm)" value={form.height} onChange={e=>setForm({...form, height: e.target.value})} />
      <input placeholder="Weight (kg)" value={form.weight} onChange={e=>setForm({...form, weight: e.target.value})} />

      <label className="block font-medium">Exercise level</label>
      <select value={form.exercise} onChange={e=>setForm({...form, exercise:e.target.value})}>
        <option value="low">Low</option>
        <option value="moderate">Moderate</option>
        <option value="high">High</option>
      </select>

      <label className="block font-medium">Diet type</label>
      <select value={form.dietType} onChange={e=>setForm({...form, dietType:e.target.value})}>
        <option value="vegan">Vegan</option>
        <option value="vegetarian">Vegetarian</option>
        <option value="eggetarian">Eggetarian</option>
        <option value="nonvegetarian">Non Vegetarian</option>
      </select>

      <button onClick={submit} className="bg-green-500 text-white px-4 py-2 rounded">Generate Plan</button>
    </div>
  )
}
