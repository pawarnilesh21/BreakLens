
function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-blue-400">
          BreakLens
        </h1>

        <p className="mt-5 text-xl font-semibold">
          Detect API Breaking Changes Before They Break Your UI.
        </p>

        <p className="mt-4 text-slate-400 leading-relaxed">
          BreakLens checks your API responses against frontend component
          requirements. It identifies missing fields, incorrect data types,
          and inaccessible nested values before they cause problems in your
          application.
        </p>

        <div className="mt-8">
          <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-5 py-2 text-sm text-blue-300">
            API Response Validation Tool
          </span>
        </div>
      </div>
    </div>
  )
}

export default App
