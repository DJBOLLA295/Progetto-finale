function Error(){
    return(
        <div className="flex flex-col justify-center items-center h-screen text-red-600 text-lg bg-gray-100 p-4 text-center">
        <p className="font-bold mb-2">Errore durante il recupero dei dati:</p>
        <p className="mt-4 text-gray-500 text-sm">Controlla la tua connessione internet o riprova più tardi.</p>
      </div>
    );  
}
export default Error