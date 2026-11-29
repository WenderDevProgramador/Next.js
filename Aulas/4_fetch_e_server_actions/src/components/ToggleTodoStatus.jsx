import { toggleTodoStatus } from "@/actions";

const ToggleTodoStatus = ({ todo }) => {
    return (
        <form action={toggleTodoStatus}>
            <input
                type="hidden"
                name="id"
                value={todo.id}
            />

            <button
                type="submit"
                className="bg-blue-500 text-white px-3 py-2 rounded cursor-pointer hover:bg-blue-600"
            >
                {todo.status === "Concluído"
                    ? "Marcar como pendente"
                    : "Marcar como concluído"}
            </button>
        </form>
    );
};

export default ToggleTodoStatus;