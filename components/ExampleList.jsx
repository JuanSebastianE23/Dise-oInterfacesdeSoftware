"use client"
import { useState } from "react"

export default function ExampleList() {
  const [step, setStep] = useState(1)

  const nextStep = () => {
    if (step < 4) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const circleStyle = (s) => {
    if (step > s) return "bg-green-500 text-white"
    if (step === s) return "bg-indigo-600 text-white"
    return "border-2 border-gray-300 text-gray-400"
  }

  const opacityStyle = (s) => {
    return step < s ? "opacity-40" : ""
  }

  const steps = [
    { num: 1, title: "Basic Details", desc: "Personal information" },
    { num: 2, title: "Company Details", desc: "Business information" },
    { num: 3, title: "Subscription Plan", desc: "Choose your plan" },
    { num: 4, title: "Payment Details", desc: "Payment method" }
  ]

  const currentStep = steps.find(s => s.num === step)

  return (
    <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
      {/* ================= HEADER ================= */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Account Setup</h1>
            <p className="text-indigo-200 text-sm mt-1">Complete all steps to create your account</p>
          </div>
          <div className="text-right">
            <p className="text-white/80 text-sm">Step {step} of 4</p>
            <p className="text-white font-semibold text-lg">{Math.round((step / 4) * 100)}% Complete</p>
          </div>
        </div>
        <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(step / 4) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="flex">
        {/* ================= SIDEBAR ================= */}
        <div className="w-72 bg-gray-50 p-8 border-r border-gray-100">
          <div className="space-y-4">
            {steps.map((s, index) => (
              <div 
                key={s.num} 
                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                  step === s.num ? "bg-white shadow-lg scale-105" : "hover:bg-gray-100"
                }`}
                onClick={() => setStep(s.num)}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${circleStyle(s.num)}`}>
                  {step > s.num ? "✓" : s.num}
                </div>
                <div className={opacityStyle(s.num)}>
                  <p className="font-semibold text-gray-800">{s.title}</p>
                  <p className="text-xs text-gray-500">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-indigo-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-indigo-900">Need Help?</p>
                <p className="text-xs text-indigo-600">Contact support</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= CENTER CONTENT ================= */}
        <div className="flex-1 p-8">
          {/* Step Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">
                STEP {step}
              </span>
              {step > 1 && (
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Completed
                </span>
              )}
            </div>
            <h2 className="text-3xl font-bold text-gray-800">{currentStep?.title}</h2>
            <p className="text-gray-500 mt-2">Please fill in the information below to continue.</p>
          </div>

          {/* Form Content */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="John"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="Doe"/>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="john@example.com"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="+1 (555) 000-0000"/>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                  <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="Acme Inc."/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company Website</label>
                  <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="https://example.com"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
                    <select className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                      <option>Select industry</option>
                      <option>Technology</option>
                      <option>Healthcare</option>
                      <option>Finance</option>
                      <option>Retail</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Size</label>
                    <select className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                      <option>Select size</option>
                      <option>1-10 employees</option>
                      <option>11-50 employees</option>
                      <option>51-200 employees</option>
                      <option>200+ employees</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: "Starter", price: "$9", period: "/month", features: ["Basic features", "5 users", "Email support"] },
                  { name: "Pro", price: "$29", period: "/month", features: ["All features", "25 users", "Priority support", "Analytics"], popular: true },
                  { name: "Enterprise", price: "$99", period: "/month", features: ["Unlimited users", "24/7 support", "Custom integrations", "Dedicated manager"] }
                ].map((plan, i) => (
                  <div key={i} className={`border-2 rounded-xl p-6 cursor-pointer transition-all hover:shadow-lg ${plan.popular ? "border-indigo-500 bg-indigo-50" : "border-gray-200 hover:border-indigo-300"}`}>
                    {plan.popular && <span className="text-xs bg-indigo-500 text-white px-2 py-1 rounded-full">Most Popular</span>}
                    <h3 className="font-bold text-xl mt-3">{plan.name}</h3>
                    <p className="text-3xl font-bold text-indigo-600 mt-2">{plan.price}<span className="text-sm text-gray-500 font-normal">{plan.period}</span></p>
                    <ul className="mt-4 space-y-2">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="text-sm text-gray-600 flex items-center gap-2">
                          <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                  <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="John Doe"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                  <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="4242 4242 4242 4242"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                    <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="MM/YY"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                    <input className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="123"/>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center">
            <button
              onClick={prevStep}
              className={`px-6 py-3 border-2 border-gray-300 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-all ${step === 1 ? "invisible" : ""}`}
            >
              ← Previous
            </button>
            <div className="flex gap-2">
              {[1,2,3,4].map(s => (
                <div key={s} className={`w-3 h-3 rounded-full transition-all ${step === s ? "bg-indigo-600 w-6" : step > s ? "bg-green-500" : "bg-gray-300"}`}></div>
              ))}
            </div>
            <button
              onClick={nextStep}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
            >
              {step === 4 ? "Complete →" : "Continue →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}