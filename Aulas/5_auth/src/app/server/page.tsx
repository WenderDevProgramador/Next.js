import { auth } from "auth"

const ServerPage = async () => {
    const session = await auth()

    if (!session || !session.user) return <p className="text-red-500">Você não está logado</p>


    return (
        <div>
            <h1>Bem-Vindo a Server Page</h1>
        </div>
    )
}

export default ServerPage















