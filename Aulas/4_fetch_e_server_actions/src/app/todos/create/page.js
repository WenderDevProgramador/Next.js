import { addTodo } from "@/actions"
import TodoCreateForm from "@/components/TodoCreateForm"


const TodoPage = () => {


    return (
        <div className="max-w-md mx-auto mt-10">
            <h1 className="text-2xl font-bold text-center mb-6">Criar nova tarefa</h1>

            <TodoCreateForm />
            
        </div>
    )
}

export default TodoPage