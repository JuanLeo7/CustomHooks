import { useState } from "react"


export const useForm = (initialForm= {} ) => {

    const[formState, setFormState] = useState(initialForm)
    
    const onInputChange = ({target}) => {
        const {name, value} = target
        setFormState({
            ...formState,
            [name] : value
        })
    }

  return {
    ...formState,
    onInputChange
  }
      
}


/* 
        username: 'Juan Leonardo',
        email: 'jleonardo@abcdef.com',
        password: '123456' */
    /*const { username,email,password } = formState */