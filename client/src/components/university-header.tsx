export default function UniversityHeader() {
  return (
    <header className="bg-institutional-blue text-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center space-x-3">
          {/* University Logo */}
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <div className="w-8 h-8 bg-institutional-blue rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">BEU</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-semibold leading-tight">
              Bihar Engineering University, Patna
            </h1>
            <p className="text-sm text-blue-100 leading-tight">
              Government of Bihar
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}