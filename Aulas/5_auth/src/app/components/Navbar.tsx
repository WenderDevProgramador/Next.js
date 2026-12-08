
import { auth, signIn, signOut } from "auth";
import Link from "next/link";

const Navbar = async () => {

    const sessions = await auth();

    return (
        <div className="w-full bg-slate-900 px-6 py-4 shadow-md flex items-center justify-between">

            <Link
                href="/"
                className="text-xl font-bold text-white hover:text-blue-400 transition-colors"
            >
                Home
            </Link>

            <div className="flex items-center gap-4">

                {sessions && sessions.user ? (
                    <div className="flex items-center gap-4">

                        <p className="text-sm font-medium text-white">
                            {sessions.user.name}
                        </p>

                        <form action={async () => {
                            "use server";
                            await signOut();
                        }}>
                            <button className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-2 rounded-lg transition-colors">
                                Sair
                            </button>
                        </form>

                    </div>
                ) : (
                    <form action={async () => {
                        "use server";
                        await signIn();
                    }}>
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors">
                            Entrar
                        </button>
                    </form>
                )}

            </div>
        </div>
    )
}

export default Navbar
