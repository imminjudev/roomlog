"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type Todo = {
  id: number;
  content: string;
  completed: boolean;
};

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedTodos = localStorage.getItem("roomlog-todos");

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) {
      return;
    }

    localStorage.setItem("roomlog-todos", JSON.stringify(todos));
  }, [todos, loaded]);

  function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const content = input.trim();

    if (!content) {
      return;
    }

    setTodos((currentTodos) => [
      ...currentTodos,
      {
        id: Date.now(),
        content,
        completed: false,
      },
    ]);

    setInput("");
  }

  function toggleTodo(id: number) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo,
      ),
    );
  }

  function deleteTodo(id: number) {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id),
    );
  }

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <main className="min-h-screen bg-[#f3eee5] px-4 py-6 text-[#4f463d]">
      <div className="mx-auto max-w-3xl border-2 border-[#6b5d50] bg-[#fffaf2] shadow-[6px_6px_0_#c8b8a4]">
        <header className="flex items-center justify-between border-b-2 border-[#6b5d50] bg-[#f5dfb8] px-5 py-4">
          <div>
            <p className="text-xs tracking-[0.25em] text-[#897969]">
              TODAY&apos;S NOTE
            </p>

            <h1 className="text-2xl font-bold">오늘의 할 일</h1>
          </div>

          <Link
            href="/"
            className="border-2 border-[#6b5d50] bg-[#fffaf2] px-4 py-2 text-sm transition hover:-translate-y-0.5"
          >
            ← 방으로
          </Link>
        </header>

        <section className="p-5 md:p-8">
          <div className="mb-6 border-2 border-[#6b5d50] bg-[#eee4d7] p-4">
            <p className="text-sm text-[#897969]">
              오늘 해야 하는 일을 하나씩 적어보십시오.
            </p>

            <p className="mt-1 font-bold">
              {completedCount} / {todos.length} 완료
            </p>
          </div>

          <form onSubmit={addTodo} className="mb-6 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="할 일을 입력하십시오."
              className="min-w-0 flex-1 border-2 border-[#6b5d50] bg-white px-4 py-3 outline-none placeholder:text-[#afa395] focus:bg-[#fffdf8]"
            />

            <button
              type="submit"
              className="border-2 border-[#6b5d50] bg-[#f5dfb8] px-5 font-bold transition hover:-translate-y-0.5 hover:shadow-[2px_2px_0_#6b5d50]"
            >
              추가
            </button>
          </form>

          <div className="space-y-3">
            {todos.length === 0 ? (
              <div className="border-2 border-dashed border-[#b8aa9a] px-4 py-12 text-center text-sm text-[#958779]">
                아직 적어둔 할 일이 없습니다.
              </div>
            ) : (
              todos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center gap-3 border-2 border-[#6b5d50] bg-white p-3"
                >
                  <button
                    type="button"
                    onClick={() => toggleTodo(todo.id)}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#6b5d50] ${
                      todo.completed ? "bg-[#c9dfc5]" : "bg-[#fffaf2]"
                    }`}
                    aria-label={
                      todo.completed ? "완료 취소" : "할 일 완료"
                    }
                  >
                    {todo.completed ? "✓" : ""}
                  </button>

                  <span
                    className={`min-w-0 flex-1 break-words ${
                      todo.completed
                        ? "text-[#9a8e82] line-through"
                        : ""
                    }`}
                  >
                    {todo.content}
                  </span>

                  <button
                    type="button"
                    onClick={() => deleteTodo(todo.id)}
                    className="border-2 border-[#6b5d50] bg-[#ead0cb] px-3 py-1 text-sm transition hover:bg-[#dfbdb7]"
                  >
                    삭제
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}