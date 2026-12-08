"use client"
import {useSession} from "next-auth/react";



const ClientPage = () => {
    const {data: session} = useSession();

    if(!session || !session.user)  return <p className="text-red-500">Você não está logado</p>


    return (
        <div>
            <h1>Bem-vindo, {session.user.name}!</h1>
        </div>
    )
}

export default ClientPage