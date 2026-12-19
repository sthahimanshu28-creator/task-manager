
interface LoadingSpinnerProps {
  message?: string;
}

function LoadingSpinner({
  message = 'Loading, please wait...',
}: LoadingSpinnerProps) {
  return (
    <div className="loading-container" role="status">
      <span className="loading-spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export default LoadingSpinner;
