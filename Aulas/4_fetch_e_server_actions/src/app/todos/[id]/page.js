
import { deleteTodo } from "@/actions";
import Button from "@/components/Button";
import ToggleTodoStatus from "@/components/ToggleTodoStatus";
import { db } from "@/db.js";
import { notFound } from "next/navigation";

const TodoShow = async ({ params }) => {
    await new Promise((a) => setTimeout(a, 1000));

    const { id } = await params;
    const todoId = Number(id);

    const todo = await db.todo.findFirst({
        where: {
            id: todoId
        }
    });

    if (!todo) return notFound();

    return (
        <div className="container mx-auto max-w-2xl p-6">
            <div className="bg-white shadow-lg rounded-xl p-6 space-y-5">

                <h1 className="text-3xl font-bold text-gray-800 border-b pb-3">
                    {todo.titulo}
                </h1>

                <div>
                    <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                        Descrição
                    </h2>

                    <p className="text-gray-700 leading-relaxed">
                        {todo.descricao}
                    </p>
                </div>

                <div>
                    <h2 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                        Status
                    </h2>

                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${todo.status === "Concluído"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                        }`}>
                        {todo.status}
                    </span>
                </div>

                <div className="pt-3 border-t flex gap-3">

                    <div className="flex-1">
                        <ToggleTodoStatus todo={todo} />
                    </div>

                    <div className="flex-1">
                        <form action={deleteTodo}>
                            <input
                                type="hidden"
                                name="id"
                                value={todo.id}
                            />

                            <Button>
                                Excluir
                            </Button>
                        </form>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default TodoShow;
