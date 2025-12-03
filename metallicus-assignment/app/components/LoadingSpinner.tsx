export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-[400px] sm:h-[500px]">
      <div className="relative">
        <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin"></div>
      </div>
    </div>
  );
}

