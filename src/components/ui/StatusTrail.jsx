export function StatusTrail({ steps, currentStep }) {
  return (
    <div className="status-trail">
      {steps.map((step, i) => {
        const stepNum = i + 1
        const isDone = stepNum < currentStep
        const isActive = stepNum === currentStep
        const state = isDone ? 'done' : isActive ? 'active' : 'pending'

        return (
          <div key={i} className={`status-trail-step ${state}`}>
            <div className={`step-circle ${state}`}>
              {isDone ? '✓' : stepNum}
            </div>
            <div className={`step-label ${state}`}>{step.label}</div>
            {step.description && (
              <div className="step-desc">{step.description}</div>
            )}
          </div>
        )
      })}
    </div>
  )
}
