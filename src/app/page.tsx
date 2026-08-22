import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3eee5] px-4 py-6 text-[#4f463d]">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-5xl flex-col overflow-hidden border-2 border-[#6b5d50] bg-[#fffaf2] shadow-[6px_6px_0_#c8b8a4]">
        {/* Header */}
        <header className="flex items-center justify-between border-b-2 border-[#6b5d50] bg-[#e8dccb] px-5 py-4">
          <div>
            <p className="text-xs tracking-[0.25em] text-[#897969]">
              MY LITTLE SPACE
            </p>

            <h1 className="text-2xl font-bold tracking-tight">
              ROOMLOG
            </h1>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <div className="border-2 border-[#6b5d50] bg-[#fffaf2] px-3 py-2">
              🪙 0
            </div>

            <button
              type="button"
              className="border-2 border-[#6b5d50] bg-[#fffaf2] px-3 py-2 transition hover:-translate-y-0.5"
              aria-label="설정"
            >
              ⚙
            </button>
          </div>
        </header>

        {/* Content */}
        <section className="flex flex-1 flex-col p-5 md:p-8">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-sm text-[#897969]">
                어서 오십시오.
              </p>

              <h2 className="text-xl font-bold">
                나의 작은 방
              </h2>
            </div>

            <p className="hidden text-xs text-[#9b8d7d] sm:block">
              오늘도 천천히 기록해보십시오.
            </p>
          </div>

          {/* Room */}
          <div className="relative min-h-[360px] flex-1 overflow-hidden border-2 border-[#6b5d50] bg-[#eadbc7]">
            {/* Wall */}
            <div className="absolute inset-x-0 top-0 h-[68%] bg-[#efe3d3]" />

            {/* Floor */}
            <div className="absolute inset-x-0 bottom-0 h-[32%] border-t-2 border-[#6b5d50] bg-[#cba982]" />

            {/* Window */}
            <div className="absolute left-[12%] top-[12%] h-32 w-28 border-4 border-[#6b5d50] bg-[#b9d6dc]">
              <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-[#6b5d50]" />

              <div className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-[#6b5d50]" />
            </div>

            {/* Desk */}
            <div className="absolute bottom-[18%] right-[12%] h-5 w-40 border-2 border-[#6b5d50] bg-[#a97956]" />

            <div className="absolute bottom-[4%] right-[14%] h-16 w-4 border-x-2 border-[#6b5d50] bg-[#8c654a]" />

            <div className="absolute bottom-[4%] right-[32%] h-16 w-4 border-x-2 border-[#6b5d50] bg-[#8c654a]" />

            {/* Lamp */}
            <div className="absolute bottom-[24%] right-[19%] h-12 w-2 bg-[#6b5d50]" />

            <div className="absolute bottom-[35%] right-[16.5%] h-8 w-8 border-2 border-[#6b5d50] bg-[#e8bf6a]" />

            {/* Bed */}
            <div className="absolute bottom-[8%] left-[8%] h-20 w-52 border-2 border-[#6b5d50] bg-[#d7a5a5]">
              <div className="absolute left-3 top-3 h-8 w-16 border-2 border-[#6b5d50] bg-[#fff6e9]" />
            </div>

            <div className="absolute bottom-[8%] left-[8%] h-28 w-3 border-2 border-[#6b5d50] bg-[#8c654a]" />

            {/* Rug */}
            <div className="absolute bottom-[3%] left-1/2 h-10 w-40 -translate-x-1/2 border-2 border-[#6b5d50] bg-[#b8a6c9]" />

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 border-2 border-[#6b5d50] bg-[#fffaf2]/90 px-3 py-1 text-xs">
              방 꾸미기는 곧 열립니다.
            </div>
          </div>

          {/* Menu */}
          <nav className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Link
              href="/todo"
              className="group border-2 border-[#6b5d50] bg-[#f5dfb8] p-4 text-left transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#6b5d50]"
            >
              <span className="mb-2 block text-2xl">✓</span>

              <strong className="block">
                오늘의 할 일
              </strong>

              <span className="text-xs text-[#76685b]">
                해야 할 일을 기록합니다.
              </span>
            </Link>

            <Link
              href="/diary"
              className="group border-2 border-[#6b5d50] bg-[#d8cbe3] p-4 text-left transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#6b5d50]"
            >
              <span className="mb-2 block text-2xl">
                📖
              </span>

              <strong className="block">일기</strong>

              <span className="text-xs text-[#76685b]">
                오늘의 마음을 남깁니다.
              </span>
            </Link>

            <button
              type="button"
              className="group border-2 border-[#6b5d50] bg-[#c9dfc5] p-4 text-left transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#6b5d50]"
            >
              <span className="mb-2 block text-2xl">
                🪑
              </span>

              <strong className="block">
                방 꾸미기
              </strong>

              <span className="text-xs text-[#76685b]">
                나만의 공간을 만듭니다.
              </span>
            </button>
          </nav>
        </section>
      </div>
    </main>
  );
}