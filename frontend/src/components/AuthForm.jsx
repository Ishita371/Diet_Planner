import React, { useState } from 'react'

export default function AuthForm({ onSignup, onSignin }){
  const [mode, setMode] = useState('signup')
  const [form, setForm] = useState({ name:'', email:'', password:'' })

  const submit = () => {
    if(mode==='signup') onSignup(form)
    else onSignin({ email: form.email, password: form.password })
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">{mode==='signup' ? 'Create account' : 'Sign in'}</h2>
      {mode === 'signup' && (
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
      )}
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
      <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
      <div className="flex gap-2 mt-2">
        <button onClick={submit} className="bg-indigo-500 text-white px-4 py-2 rounded">{mode==='signup' ? 'Sign up' : 'Sign in'}</button>
        <button onClick={()=>setMode(mode==='signup'?'signin':'signup')} className="px-4 py-2 rounded">{mode==='signup'?'Have an account?':'Create account'}</button>
      </div>
    </div>
  )
}
