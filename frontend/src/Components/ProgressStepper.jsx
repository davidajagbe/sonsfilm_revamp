import { CheckCircleIcon } from "@heroicons/react/24/outline"

const ProgressStepper = ({ steps, currentStep, title }) => {
  return (
    <div className="col-span-1 bg-gray-50 border-r border-gray-200 p-6">
      <h1 className="text-xl font-bold text-[#4B5320] mb-8">{title}</h1>

      <div className="relative space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isCompleted = index < currentStep
          const isActive = index === currentStep
          const isNotLast = index < steps.length - 1

          return (
            <div key={step.id} className="relative">
              <div
                className={`flex items-start space-x-3 p-3 rounded-lg transition-colors mb-30 ${
                  isActive ? "" : ""
                }`}
              >
                <div className="flex-shrink-0 relative z-10">
                  {isCompleted ? (
                    <CheckCircleIcon className="w-6 h-6 text-[#4B5320]" />
                  ) : (
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isActive ? "border-[#4B5320]" : "border-gray-300"
                      }`}
                    >
                      {isActive ? (
                        <Icon className="w-4 h-4 text-[#4B5320]" />
                      ) : (
                        <span className="text-xs text-gray-500">{index + 1}</span>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-sm font-medium ${isActive || isCompleted ? "text-[#4B5320]" : "text-gray-500"}`}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                </div>
              </div>

              {isNotLast && (
                <div className="absolute left-[23px] top-[80px] w-0.5 h-24 bg-gray-300 z-0">
                  {isCompleted && <div className="w-full h-full bg-[#4B5320] transition-all duration-300"></div>}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ProgressStepper
