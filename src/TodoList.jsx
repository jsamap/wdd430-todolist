import { TodoItem } from "./TodoItem"

export function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <ul className="list">
      {todos.length === 0 && "No Todos"}
      {todos.map((todo) => {
        return (
          <TodoItem
            {...todo} // Includes all the values from a todo item
            key={todo.id}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo} 
          />
        )
      })}
    </ul>
  )
}
