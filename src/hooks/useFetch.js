import React, { useCallback, useState } from 'react'

export const useFetch = (baseUrl) => {
    const [data,setData] = useState([]);
    const [response,setResponse] = useState(null);
    const [isLoading,setIsLoading] = useState(false);
    const [error,setError] = useState(null);

    const fetchData = useCallback(async (endpoint="", method="GET", body=null) => {
        setIsLoading(true);
        setError(null);
        setResponse(null);

        try {
            const options ={
                method,
                headers: {'Content-Type': 'application/json; charset=UTF-8'}
            }
                if (body) options.body = JSON.stringify(body);

                const res= await fetch(`${baseUrl}${endpoint}`,options);
                if (!res.ok) {
                    throw new Error(`Error HTTP ${res.status}`)
                }
                const json = await res.json()
                /* Si es metodo GET -> guardamos en data */
                /* Si es metodo POST,PUT,DELETE -> guardamos en response */

            if (method==='GET') {
                setData(Array.isArray(json) ? json : [json] )
            } else {
                setResponse(json)
            }
        } catch (error) {
            setError(error.message)
        } finally {
            setIsLoading(false)
        }

    },[baseUrl]);



  return {
    data,
    response,
    isLoading,
    error,
    fetchData
  }
}
