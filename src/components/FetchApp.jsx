import React, { useEffect, useState } from 'react'
import { useFetch } from '../hooks/useFetch'

export const FetchApp = () => {

    const urlBase = 'https://jsonplaceholder.typicode.com'
    

    const {data, response, isLoading,error, fetchData} = useFetch(urlBase)
    const[refresh, setRefresh] = useState(0)

    const body ={
        title: 'foo',
        body: 'bar',
        userId: 1
    }

    /* hacemos GET al montar el componente */
    useEffect(() =>{
        fetchData("/users",'GET')
    },[fetchData, refresh]) /*useEffect que incluye refresh como dependencia */
    
    /*Handler para POST manual */
    const handleCreateUser= () =>{
        fetchData("/posts","POST", body)
    }
    /*Handler para actualizar, PUT */
    const handleUpdateUser = (id) => {
        const body ={
            id,
            title:"Updated Title",
            body: "Updated Body",
            userID: 1
        }
        fetchData(`/posts/${id}`,"PUT", body)

    }
    /*Handler para ELIMINAR, DELETE*/
    const handleDeleteUser = (id) =>{
        fetchData(`/posts/${id}`,"DELETE")
    }

  return (
    <>
        <h2>Lista de Usuarios</h2>
        {isLoading 
        ? <h4>Cargando...</h4> 
        : error 
        ? <h4>Ha ocurrido un error: {error}</h4>
        :
        <div style={{padding:"1rem"}}>
        <button onClick={handleCreateUser}>Crear Usuarios</button>
        <button onClick={() => setRefresh(prev => prev + 1)}>Refresh</button>
        {response && 
        (<pre style={{background:"#f4f4f4", padding:"10px" }}>
            {JSON.stringify(response,null,2)}
        </pre>)}
        <table className="table">
          <thead>
              <tr>
                  <th scope="col">#</th>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Website</th>
              </tr>
          </thead>
          <tbody>
            {
                data.map( user => {
                    return(
                        <tr key={user.id}>
                            <th scope="row">{user.id}</th>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.website}</td>
                            <td>
                                <button onClick={handleUpdateUser}>Editar</button>
                                <button onClick={handleDeleteUser}>Eliminar</button>
                            </td>
                        </tr>
                        )
                    })
              }
          </tbody>
        </table>
        </div>
        }
</>)}