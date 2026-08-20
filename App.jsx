import "./App.css";
function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="w-80 h-60 bg-white border-2 border-blue-500 rounded-2xl p-6 text-center shadow-lg">

        <h1 className="text-3xl font-bold text-blue-500">
          Hello Wisal
        </h1>

        <p className="mt-4 text-gray-600">
          I am learning react js
        </p>

        <button className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition">
          Start
        </button>

      </div>

    </div>
  );
}

export default App;