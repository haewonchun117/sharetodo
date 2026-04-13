"use client"

import { useEffect } from "react"

export default function ShareTodo() {
  useEffect(() => {
    // Sample public todo data
    const publicTodos = [
      {
        id: 1,
        title: "코딩 마스터 되기",
        category: "개발",
        author: "김개발",
        tasks: [
          { text: "JavaScript 기초 학습", done: false },
          { text: "React 프로젝트 만들기", done: true },
          { text: "TypeScript 배우기", done: false },
        ],
      },
      {
        id: 2,
        title: "건강한 몸 만들기",
        category: "운동",
        author: "박헬스",
        tasks: [
          { text: "아침 러닝 30분", done: false },
          { text: "스쿼트 50개", done: false },
          { text: "플랭크 3분", done: true },
        ],
      },
      {
        id: 3,
        title: "자격증 취득 계획",
        category: "공부",
        author: "이공부",
        tasks: [
          { text: "정보처리기사 필기 공부", done: false },
          { text: "기출문제 풀기", done: false },
          { text: "실기 준비", done: false },
        ],
      },
      {
        id: 4,
        title: "독서 습관 기르기",
        category: "자기계발",
        author: "최독서",
        tasks: [
          { text: "매일 30분 독서", done: true },
          { text: "독서 노트 작성", done: false },
          { text: "월 4권 읽기", done: false },
        ],
      },
      {
        id: 5,
        title: "웹 개발 프로젝트",
        category: "개발",
        author: "정코딩",
        tasks: [
          { text: "기획서 작성", done: true },
          { text: "UI 디자인", done: true },
          { text: "프론트엔드 구현", done: false },
          { text: "백엔드 API 개발", done: false },
        ],
      },
      {
        id: 6,
        title: "영어 공부 계획",
        category: "공부",
        author: "한영어",
        tasks: [
          { text: "단어 50개 암기", done: false },
          { text: "영어 팟캐스트 듣기", done: false },
          { text: "영어 일기 쓰기", done: false },
        ],
      },
      {
        id: 7,
        title: "홈트레이닝",
        category: "운동",
        author: "강운동",
        tasks: [
          { text: "푸쉬업 30개", done: false },
          { text: "버피 20개", done: false },
          { text: "스트레칭 15분", done: true },
        ],
      },
      {
        id: 8,
        title: "시간 관리 습관",
        category: "자기계발",
        author: "윤시간",
        tasks: [
          { text: "일일 계획 세우기", done: false },
          { text: "포모도로 기법 실천", done: false },
          { text: "주간 회고하기", done: false },
        ],
      },
    ]

    let myTodos: { id: number; text: string; done: boolean }[] = []
    let selectedCategory = "전체"
    let nextId = 1

    const categories = ["전체", "공부", "운동", "자기계발", "개발"]

    function renderCategories() {
      const container = document.getElementById("category-buttons")
      if (!container) return

      container.innerHTML = categories
        .map(
          (cat) => `
        <button 
          class="category-btn ${selectedCategory === cat ? "active" : ""}" 
          data-category="${cat}"
        >
          ${cat}
        </button>
      `
        )
        .join("")

      container.querySelectorAll(".category-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const target = e.target as HTMLButtonElement
          selectedCategory = target.dataset.category || "전체"
          renderCategories()
          renderPublicTodos()
        })
      })
    }

    function renderPublicTodos() {
      const container = document.getElementById("public-todos")
      if (!container) return

      const filtered =
        selectedCategory === "전체"
          ? publicTodos
          : publicTodos.filter((todo) => todo.category === selectedCategory)

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <p>해당 카테고리의 할 일 목록이 없습니다.</p>
          </div>
        `
        return
      }

      container.innerHTML = filtered
        .map(
          (todo) => `
        <div class="todo-card">
          <div class="card-header">
            <h3 class="card-title">${todo.title}</h3>
            <span class="card-category">${todo.category}</span>
          </div>
          <p class="card-author">by ${todo.author}</p>
          <ul class="task-list">
            ${todo.tasks
              .map(
                (task, index) => `
              <li class="task-item ${task.done ? "done" : ""}">
                <span class="checkbox ${task.done ? "checked" : ""}"></span>
                <span class="task-text">${task.text}</span>
                <button class="add-single-task-btn" data-todo-id="${todo.id}" data-task-index="${index}">추가</button>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      `
        )
        .join("")

      container.querySelectorAll(".add-single-task-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const target = e.target as HTMLButtonElement
          const todoId = parseInt(target.dataset.todoId || "0")
          const taskIndex = parseInt(target.dataset.taskIndex || "0")
          const todo = publicTodos.find((t) => t.id === todoId)
          if (todo && todo.tasks[taskIndex]) {
            const taskText = todo.tasks[taskIndex].text
            myTodos.push({ id: nextId++, text: taskText, done: false })
            renderMyTodos()
            showToast("할 일이 추가되었습니다!")
          }
        })
      })
    }

    function renderMyTodos() {
      const container = document.getElementById("my-todos-list")
      if (!container) return

      if (myTodos.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <p>아직 할 일이 없습니다.</p>
            <p class="hint">왼쪽에서 할 일을 추가하거나 직접 입력하세요.</p>
          </div>
        `
        return
      }

      container.innerHTML = myTodos
        .map(
          (todo) => `
        <li class="my-task-item ${todo.done ? "done" : ""}">
          <button class="my-checkbox ${todo.done ? "checked" : ""}" data-id="${todo.id}"></button>
          <span class="my-task-text">${todo.text}</span>
          <button class="delete-btn" data-id="${todo.id}">삭제</button>
        </li>
      `
        )
        .join("")

      container.querySelectorAll(".my-checkbox").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const target = e.target as HTMLButtonElement
          const id = parseInt(target.dataset.id || "0")
          const todo = myTodos.find((t) => t.id === id)
          if (todo) {
            todo.done = !todo.done
            renderMyTodos()
          }
        })
      })

      container.querySelectorAll(".delete-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const target = e.target as HTMLButtonElement
          const id = parseInt(target.dataset.id || "0")
          myTodos = myTodos.filter((t) => t.id !== id)
          renderMyTodos()
        })
      })
    }

    function showToast(message: string) {
      const toast = document.getElementById("toast")
      if (!toast) return
      toast.textContent = message
      toast.classList.add("show")
      setTimeout(() => {
        toast.classList.remove("show")
      }, 2000)
    }

    function setupAddTodo() {
      const input = document.getElementById("new-todo-input") as HTMLInputElement
      const addBtn = document.getElementById("add-todo-btn")

      function addTodo() {
        const text = input?.value.trim()
        if (text) {
          myTodos.push({ id: nextId++, text, done: false })
          input.value = ""
          renderMyTodos()
        }
      }

      addBtn?.addEventListener("click", addTodo)
      input?.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addTodo()
      })
    }

    // Initialize
    renderCategories()
    renderPublicTodos()
    renderMyTodos()
    setupAddTodo()
  }, [])

  return (
    <>
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: "Pretendard", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
          min-height: 100vh;
        }

        .container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 24px;
          min-height: 100vh;
        }

        .header {
          text-align: center;
          margin-bottom: 32px;
        }

        .logo {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1e293b;
          margin-bottom: 8px;
        }

        .logo span {
          color: #3b82f6;
        }

        .subtitle {
          color: #64748b;
          font-size: 1rem;
        }

        .category-filter {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }

        .category-btn {
          padding: 10px 20px;
          border: none;
          border-radius: 24px;
          background: white;
          color: #475569;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        }

        .category-btn:hover {
          background: #f1f5f9;
          transform: translateY(-2px);
        }

        .category-btn.active {
          background: #3b82f6;
          color: white;
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }

        .main-content {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 32px;
        }

        @media (max-width: 1024px) {
          .main-content {
            grid-template-columns: 1fr;
          }
        }

        .section-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .section-title::before {
          content: "";
          width: 4px;
          height: 20px;
          background: #3b82f6;
          border-radius: 2px;
        }

        /* Public Todos Section */
        .public-section {
          background: transparent;
        }

        .public-todos-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }

        .todo-card {
          background: white;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
        }

        .todo-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 8px;
          gap: 12px;
        }

        .card-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #1e293b;
          flex: 1;
        }

        .card-category {
          padding: 4px 12px;
          background: #eff6ff;
          color: #3b82f6;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
          white-space: nowrap;
        }

        .card-author {
          color: #94a3b8;
          font-size: 0.85rem;
          margin-bottom: 16px;
        }

        .task-list {
          list-style: none;
          margin-bottom: 16px;
        }

        .task-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 0;
          border-bottom: 1px solid #f1f5f9;
        }

        .task-item:last-child {
          border-bottom: none;
        }

        .add-single-task-btn {
          margin-left: auto;
          padding: 6px 14px;
          background: #eff6ff;
          color: #3b82f6;
          border: none;
          border-radius: 8px;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .add-single-task-btn:hover {
          background: #3b82f6;
          color: white;
        }

        .checkbox {
          width: 18px;
          height: 18px;
          border: 2px solid #cbd5e1;
          border-radius: 4px;
          flex-shrink: 0;
        }

        .checkbox.checked {
          background: #3b82f6;
          border-color: #3b82f6;
          position: relative;
        }

        .checkbox.checked::after {
          content: "✓";
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 12px;
        }

        .task-text {
          color: #475569;
          font-size: 0.9rem;
        }

        .task-item.done .task-text {
          text-decoration: line-through;
          color: #94a3b8;
        }

        

        /* My Todos Section */
        .my-section {
          background: white;
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
          height: fit-content;
          position: sticky;
          top: 24px;
        }

        .add-todo-form {
          display: flex;
          gap: 10px;
          margin-bottom: 24px;
        }

        .add-todo-form input {
          flex: 1;
          padding: 14px 16px;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 0.95rem;
          transition: all 0.2s ease;
          outline: none;
        }

        .add-todo-form input:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .add-todo-form input::placeholder {
          color: #94a3b8;
        }

        .add-todo-form button {
          padding: 14px 24px;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .add-todo-form button:hover {
          background: #2563eb;
        }

        .my-todos-list {
          list-style: none;
          max-height: 500px;
          overflow-y: auto;
        }

        .my-task-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          background: #f8fafc;
          border-radius: 12px;
          margin-bottom: 10px;
          transition: all 0.2s ease;
        }

        .my-task-item:hover {
          background: #f1f5f9;
        }

        .my-checkbox {
          width: 22px;
          height: 22px;
          border: 2px solid #cbd5e1;
          border-radius: 6px;
          background: white;
          cursor: pointer;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .my-checkbox:hover {
          border-color: #3b82f6;
        }

        .my-checkbox.checked {
          background: #3b82f6;
          border-color: #3b82f6;
        }

        .my-checkbox.checked::after {
          content: "✓";
          color: white;
          font-size: 14px;
          font-weight: bold;
        }

        .my-task-text {
          flex: 1;
          color: #334155;
          font-size: 0.95rem;
        }

        .my-task-item.done .my-task-text {
          text-decoration: line-through;
          color: #94a3b8;
        }

        .delete-btn {
          padding: 6px 14px;
          background: #fee2e2;
          color: #dc2626;
          border: none;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .delete-btn:hover {
          background: #fecaca;
        }

        .empty-state {
          text-align: center;
          padding: 40px 20px;
          color: #94a3b8;
        }

        .empty-state p {
          margin-bottom: 8px;
        }

        .empty-state .hint {
          font-size: 0.85rem;
        }

        /* Toast */
        .toast {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%) translateY(100px);
          background: #1e293b;
          color: white;
          padding: 14px 28px;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 500;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
          opacity: 0;
          transition: all 0.3s ease;
          z-index: 1000;
        }

        .toast.show {
          transform: translateX(-50%) translateY(0);
          opacity: 1;
        }

        @media (max-width: 640px) {
          .container {
            padding: 16px;
          }

          .logo {
            font-size: 2rem;
          }

          .main-content {
            gap: 24px;
          }

          .my-section {
            position: static;
          }

          .public-todos-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="container">
        <header className="header">
          <h1 className="logo">
            share<span>todo</span>
          </h1>
          <p className="subtitle">다른 사람들의 할 일 목록을 참고하고, 나만의 리스트를 만들어보세요</p>
        </header>

        <div className="category-filter" id="category-buttons"></div>

        <main className="main-content">
          <section className="public-section">
            <h2 className="section-title">공유된 할 일 목록</h2>
            <div className="public-todos-grid" id="public-todos"></div>
          </section>

          <aside className="my-section">
            <h2 className="section-title">내 할 일</h2>
            <div className="add-todo-form">
              <input type="text" id="new-todo-input" placeholder="새로운 할 일 입력..." />
              <button id="add-todo-btn">추가</button>
            </div>
            <ul className="my-todos-list" id="my-todos-list"></ul>
          </aside>
        </main>

        <div className="toast" id="toast"></div>
      </div>
    </>
  )
}
