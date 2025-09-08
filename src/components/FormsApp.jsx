import { useForm } from "../hooks/useForm"

export const FormsApp = () => {

        const initialForm ={
        username: "",
        email: "",
        password: ""
    }

    const {username, email, password,onInputChange} = useForm(initialForm)


    const handleSubmit = (event) =>{
        event.preventDefault()
        console.log(username, email, password)
    }


  return (
            <><div>
                <h2 className="h2Tit">FormsApp</h2>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="exampleInputEmail1" className="form-label">Username</label>
                     <input 
                        type="text"
                        className="form-control"
                        id="username"
                        name="username"
                        value={username}
                        onChange={onInputChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                     <input 
                        type="email" 
                        className="form-control" 
                        id="email"
                        name="email"
                        value={email}
                        onChange={onInputChange} />
                </div>
                <div className="mb-3">
                  <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                     <input 
                        type="password" 
                        className="form-control" 
                        id="password"
                        name="password"
                        value={password}
                        onChange={onInputChange}/>
                </div>
              <button type="submit" className="btn btn-primary">Submit</button>
          </form></>
  )
}
