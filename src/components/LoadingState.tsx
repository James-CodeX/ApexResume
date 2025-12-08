export default function LoadingState() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="mb-8">
          <div className="w-16 h-16 border-4 border-[#2C5F4F] border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
        
        <h2 className="font-playfair text-3xl font-semibold mb-4 animate-shimmer">
          AI is analyzing your resume...
        </h2>
        
        <p className="text-[#6B6B6B] text-base font-inter max-w-md mx-auto">
          Transforming your experience into high-impact content
        </p>
      </div>
    </div>
  );
}
