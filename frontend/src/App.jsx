import React, { useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import AuthForm from './components/AuthForm'
import BMIForm from './components/BMIForm'
import PlanCard from './components/PlanCard'

export default function App() {

  const [user, setUser] = useState(null)
  const [step, setStep] = useState(0)      // 0 = login/signup, 1 = BMI form, 2 = plan
  const [profile, setProfile] = useState(null)

  // Sign Up
  const handleSignup = (payload) => {
    setUser({ id: 'local-user', name: payload.name, email: payload.email })
    setStep(1)
  }

  // Sign In
  const handleSignin = (payload) => {
    setUser({ id: 'local-user', name: 'You', email: payload.email })
    setStep(1)
  }

  // Submit BMI → Get plan
  const handleProfile = async (payload) => {
    try {
      const res = await axios.post('http://localhost:8000/plan', {
        height: Number(payload.height),
        weight: Number(payload.weight),
        age: Number(payload.age),
        gender: payload.gender,
        exercise: payload.exercise,
        dietType: payload.dietType
      })

      setProfile(res.data)
      setStep(2)

    } catch (err) {
      console.error(err)
      alert("Backend not running or error occurred.")
    }
  }

  const handleSignOut = () => {
    setUser(null)
    setProfile(null)
    setStep(0)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="w-full max-w-4xl"
      >
        
        {/* Header */}
        <div className="header-gradient p-6 rounded-xl mb-6 text-center">
          <h1 className="text-3xl font-bold">Diet Planner (ML)</h1>
          <p className="mt-2 text-sm">
            Personalized diet recommendations generated using ML.
          </p>
        </div>

        {/* ------------------ PAGE 1 — LOGIN ------------------ */}
        {step === 0 && (
          <div className="card p-6 mx-auto max-w-md text-center">
            <AuthForm onSignup={handleSignup} onSignin={handleSignin} />
          </div>
        )}

        {/* ------------------ PAGE 2 — BMI FORM ------------------ */}
        {step === 1 && (
          <div className="card p-6 mx-auto max-w-md text-center">
            <BMIForm onSubmit={handleProfile} />

            <p className="mt-4 text-sm text-gray-500">
              Your personalized diet plan will be generated after submitting your details.
            </p>
          </div>
        )}

        {/* ------------------ PAGE 3 — DIET PLAN ------------------ */}
        {step === 2 && (
          <div className="card p-6 mx-auto w-full">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* LEFT — Diet Plan */}
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <PlanCard profile={profile} />
              </div>

              {/* RIGHT — Model Explanation */}
              <div className="bg-gray-100 p-4 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold mb-3">How the ML Model Works</h3>
                <ul className="list-disc pl-5 text-sm space-y-2">
                  <li>The model processes your height, weight, age, gender, and activity level.</li>
                  <li>Inputs are encoded and fed into a trained machine learning classifier.</li>
                  <li>The classifier predicts your suitable diet category.</li>
                  <li>The predicted category maps to a curated meal plan.</li>
                  <li>The final output is a personalized daily diet recommendation.</li>
                </ul>
              </div>

            </div>

            <button 
              className="mt-6 w-full bg-red-500 text-white py-2 rounded"
              onClick={handleSignOut}
            >
              Sign Out
            </button>

          </div>
        )}

      </motion.div>
    </div>
  )
}
