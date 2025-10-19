function Loading() {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-24 w-24 border-t-4 border-b-4 border-blue-500"></div>

        <p className="ml-4 mt-4 text-xl text-gray-700">Caricamento dati emissioni...</p>
      </div>
  );
}

export default Loading;