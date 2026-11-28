
"use client";

import { addTodo } from "@/actions";

const TodoCreateForm = () => {

    return (
        <form
            action={addTodo}
            className="flex flex-col gap-4 p-4 bg-white shadow-lg rounded-lg"
        >

            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Título
            </label>

            <input
                id="title"
                type="text"
                name="title"
                placeholder="Digite o título"
                required
                className="mt-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm"
            />

            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Descrição
            </label>

            <textarea
                id="description"
                name="description"
                placeholder="Descrição da tarefa"
                required
                className="mt-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm h-32"
            />

            <button
                type="submit"
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 cursor-pointer"
            >
                Criar Tarefa
            </button>

        </form>
    );
};

export default TodoCreateForm;
