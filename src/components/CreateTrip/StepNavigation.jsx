import React from "react";

export default function StepNavigation({ steps, currentStep }) {
  return (
    <div className="w-full">
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div key={index} className="w-full">
            <div className="relative flex flex-col items-center">
              <div
                className={`rounded-full w-10 h-10 flex items-center justify-center ${
                  index <= currentStep
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {index + 1}
              </div>
              <div
                className={`mt-2 text-sm text-center ${
                  index <= currentStep ? "text-blue-600" : "text-gray-500"
                }`}
              >
                {step}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 z-0"></div>
        <div
          className="absolute top-0 left-0 h-1 bg-blue-600 z-10 transition-all duration-300"
          style={{
            width: `${(currentStep / (steps.length - 1)) * 100}%`
          }}
        ></div>
      </div>
    </div>
  );
}