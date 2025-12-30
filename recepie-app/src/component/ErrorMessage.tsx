import type {ErrorMessageProps} from "../types/index";

export default function ErrorMessage  ({message, onRetry}: ErrorMessageProps ) {
  return(
  <div className="error-container">
    <p className="error-message">Error: {message}</p>
    {onRetry && (
      <button className="retry-button" onClick={onRetry}>
        Try Again
      </button>
    )}
  </div>
  );
}


