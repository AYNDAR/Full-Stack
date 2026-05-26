export const ErrorMessage = ({ message, onRetry }: { message: string; onRetry?: () => void }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
      <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 3a9 9 0 100 18A9 9 0 0012 3z" />
      </svg>
    </div>
    <p className="font-sans text-espresso-600">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="text-sm font-medium text-espresso-700 underline underline-offset-4">
        Try again
      </button>
    )}
  </div>
);
