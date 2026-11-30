export const ErrorBanner = ({ message }: { message: string }) => (
  <p role="alert" className="mx-auto mb-2 w-full max-w-2xl rounded-xl bg-red-50 px-4 py-2 text-sm text-red-800">
    {message}
  </p>
);
