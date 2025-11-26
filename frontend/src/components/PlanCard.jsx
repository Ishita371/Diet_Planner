import React from "react";

export default function PlanCard({ profile }) {
  if (!profile || !profile.plan) {
    return (
      <div>
        <h3 className="text-lg font-semibold">Your plan will appear here</h3>
        <p className="mt-2 text-sm text-gray-600">
          Fill the form to generate your personalized diet plan.
        </p>
      </div>
    );
  }

  const plans = Array.isArray(profile.plan)
    ? profile.plan
    : [profile.plan];

  return (
    <div className="space-y-4">
      {plans.map((dayPlan, index) => (
        <div key={index} className="p-4 border rounded shadow-sm bg-white">
          <h4 className="font-bold text-lg mb-2">Day {index + 1}</h4>

          {typeof dayPlan === "object" ? (
            <ul className="list-disc pl-6 text-sm space-y-1">
              {Object.entries(dayPlan).map(([mealName, mealValue]) => (
                <li key={mealName}>
                  <strong className="capitalize">{mealName}:</strong>{" "}
                  {String(mealValue)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm">{String(dayPlan)}</p>
          )}
        </div>
      ))}
    </div>
  );
}
