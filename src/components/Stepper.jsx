import ControlRenderer from './ControlRenderer.jsx';

export default function Stepper({
  steps,
  activeStep,
  onStepChange,
  config,
  template,
  onChange,
  onToggleSash,
  issues,
}) {
  return (
    <div className="stepper">
      <nav className="stepper-nav">
        {steps.map((step) => (
          <button
            key={step.id}
            type="button"
            className={activeStep === step.id ? 'step active' : 'step'}
            onClick={() => onStepChange(step.id)}
          >
            <span className="step-title">{step.title}</span>
            <span className="step-meta">{step.description}</span>
          </button>
        ))}
      </nav>
      <div className="stepper-panel">
        {issues?.errors?.length ? (
          <div className="issue-banner">
            {issues.errors.map((error) => (
              <p key={error}>{error}</p>
            ))}
          </div>
        ) : null}
        {steps
          .filter((step) => step.id === activeStep)
          .map((step) => (
            <div key={step.id}>
              <h2>{step.title}</h2>
              <p className="step-description">{step.description}</p>
              {step.controls.map((control) => (
                <ControlRenderer
                  key={control.id}
                  control={control}
                  config={config}
                  template={template}
                  onChange={onChange}
                  onToggleSash={onToggleSash}
                />
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}
