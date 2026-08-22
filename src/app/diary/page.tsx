"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type Mood = "happy" | "good" | "normal" | "sad" | "angry";

type Diary = {
  id: number;
  date: string;
  title: string;
  content: string;
  mood: Mood;
  isPrivate: boolean;
  createdAt: string;
  updatedAt: string;
};

const moods: { value: Mood; emoji: string; label: string }[] = [
  { value: "happy", emoji: "😊", label: "행복" },
  { value: "good", emoji: "🙂", label: "좋음" },
  { value: "normal", emoji: "😐", label: "평범" },
  { value: "sad", emoji: "😢", label: "슬픔" },
  { value: "angry", emoji: "😡", label: "화남" },
];

function getToday() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function DiaryPage() {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [selectedDate, setSelectedDate] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState<Mood>("normal");
  const [isPrivate, setIsPrivate] = useState(true);

  useEffect(() => {
    setSelectedDate(getToday());

    const saved = localStorage.getItem("roomlog-diaries");

    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Diary[];
        setDiaries(parsed);
      } catch {
        localStorage.removeItem("roomlog-diaries");
      }
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) {
      return;
    }

    localStorage.setItem("roomlog-diaries", JSON.stringify(diaries));
  }, [diaries, loaded]);

  useEffect(() => {
    if (!selectedDate) {
      return;
    }

    const diary = diaries.find((item) => item.date === selectedDate);

    if (diary) {
      setTitle(diary.title);
      setContent(diary.content);
      setMood(diary.mood);
      setIsPrivate(diary.isPrivate);
    } else {
      setTitle("");
      setContent("");
      setMood("normal");
      setIsPrivate(true);
    }
  }, [selectedDate, diaries]);

  function saveDiary(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedDate) {
      return;
    }

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      return;
    }

    const existingDiary = diaries.find(
      (item) => item.date === selectedDate,
    );

    if (existingDiary) {
      setDiaries((current) =>
        current.map((item) =>
          item.date === selectedDate
            ? {
                ...item,
                title: trimmedTitle,
                content: trimmedContent,
                mood,
                isPrivate,
                updatedAt: new Date().toISOString(),
              }
            : item,
        ),
      );

      return;
    }

    const newDiary: Diary = {
      id: Date.now(),
      date: selectedDate,
      title: trimmedTitle,
      content: trimmedContent,
      mood,
      isPrivate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setDiaries((current) => [...current, newDiary]);
  }

  function deleteDiary() {
    const existingDiary = diaries.find(
      (item) => item.date === selectedDate,
    );

    if (!existingDiary) {
      return;
    }

    const confirmed = window.confirm(
      `${selectedDate} 일기를 삭제하시겠습니까?`,
    );

    if (!confirmed) {
      return;
    }

    setDiaries((current) =>
      current.filter((item) => item.date !== selectedDate),
    );

    setTitle("");
    setContent("");
    setMood("normal");
    setIsPrivate(true);
  }

  function selectDiary(diary: Diary) {
    setSelectedDate(diary.date);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  const selectedDiary = diaries.find(
    (item) => item.date === selectedDate,
  );

  const sortedDiaries = [...diaries].sort((a, b) =>
    b.date.localeCompare(a.date),
  );

  const currentMood = moods.find((item) => item.value === mood);

  return (
    <main className="min-h-screen bg-[#f3eee5] px-4 py-6 text-[#4f463d]">
      <div className="mx-auto max-w-4xl border-2 border-[#6b5d50] bg-[#fffaf2] shadow-[6px_6px_0_#c8b8a4]">
        {/* Header */}
        <header className="flex items-center justify-between border-b-2 border-[#6b5d50] bg-[#d8cbe3] px-5 py-4">
          <div>
            <p className="text-xs tracking-[0.25em] text-[#766b7d]">
              MY DIARY
            </p>

            <h1 className="text-2xl font-bold">오늘의 기록</h1>
          </div>

          <Link
            href="/"
            className="border-2 border-[#6b5d50] bg-[#fffaf2] px-4 py-2 text-sm transition hover:-translate-y-0.5"
          >
            ← 방으로
          </Link>
        </header>

        <div className="grid gap-6 p-5 md:p-8 lg:grid-cols-[1fr_280px]">
          {/* Diary editor */}
          <section>
            <form onSubmit={saveDiary}>
              <div className="mb-5 border-2 border-[#6b5d50] bg-[#eee4d7] p-4">
                <label
                  htmlFor="diary-date"
                  className="mb-2 block text-xs font-bold tracking-widest text-[#897969]"
                >
                  DATE
                </label>

                <input
                  id="diary-date"
                  type="date"
                  value={selectedDate}
                  onChange={(event) =>
                    setSelectedDate(event.target.value)
                  }
                  className="border-2 border-[#6b5d50] bg-[#fffaf2] px-3 py-2 outline-none"
                />
              </div>

              {/* Mood */}
              <div className="mb-5">
                <p className="mb-2 text-sm font-bold">오늘의 기분</p>

                <div className="flex flex-wrap gap-2">
                  {moods.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setMood(item.value)}
                      className={`border-2 border-[#6b5d50] px-3 py-2 transition ${
                        mood === item.value
                          ? "translate-y-[-2px] bg-[#d8cbe3] shadow-[2px_2px_0_#6b5d50]"
                          : "bg-white hover:bg-[#f7f1e9]"
                      }`}
                      title={item.label}
                    >
                      <span className="text-xl">{item.emoji}</span>
                    </button>
                  ))}
                </div>

                <p className="mt-2 text-xs text-[#897969]">
                  {currentMood?.emoji} {currentMood?.label}
                </p>
              </div>

              {/* Title */}
              <div className="mb-4">
                <label
                  htmlFor="diary-title"
                  className="mb-2 block text-sm font-bold"
                >
                  제목
                </label>

                <input
                  id="diary-title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="오늘 하루에 제목을 붙여보십시오."
                  className="w-full border-2 border-[#6b5d50] bg-white px-4 py-3 outline-none placeholder:text-[#afa395] focus:bg-[#fffdf8]"
                />
              </div>

              {/* Content */}
              <div className="mb-4">
                <label
                  htmlFor="diary-content"
                  className="mb-2 block text-sm font-bold"
                >
                  기록
                </label>

                <textarea
                  id="diary-content"
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  placeholder="오늘 있었던 일을 자유롭게 기록하십시오."
                  rows={12}
                  className="w-full resize-y border-2 border-[#6b5d50] bg-white px-4 py-3 leading-7 outline-none placeholder:text-[#afa395] focus:bg-[#fffdf8]"
                />
              </div>

              {/* Private */}
              <label className="mb-6 flex cursor-pointer items-center gap-3 border-2 border-[#6b5d50] bg-[#eee4d7] p-3">
                <input
                  type="checkbox"
                  checked={isPrivate}
                  onChange={(event) =>
                    setIsPrivate(event.target.checked)
                  }
                  className="h-4 w-4"
                />

                <div>
                  <p className="text-sm font-bold">
                    🔒 나만 보기
                  </p>

                  <p className="text-xs text-[#897969]">
                    비밀 일기로 저장합니다.
                  </p>
                </div>
              </label>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 border-2 border-[#6b5d50] bg-[#d8cbe3] px-5 py-3 font-bold transition hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#6b5d50]"
                >
                  {selectedDiary ? "일기 수정" : "일기 저장"}
                </button>

                {selectedDiary && (
                  <button
                    type="button"
                    onClick={deleteDiary}
                    className="border-2 border-[#6b5d50] bg-[#ead0cb] px-5 py-3 font-bold transition hover:bg-[#dfbdb7]"
                  >
                    삭제
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* Diary list */}
          <aside>
            <div className="border-2 border-[#6b5d50] bg-[#f8f0e6]">
              <div className="border-b-2 border-[#6b5d50] bg-[#e8dccb] px-4 py-3">
                <h2 className="font-bold">지난 기록</h2>

                <p className="text-xs text-[#897969]">
                  총 {diaries.length}개의 일기
                </p>
              </div>

              <div className="max-h-[620px] space-y-2 overflow-y-auto p-3">
                {sortedDiaries.length === 0 ? (
                  <div className="border-2 border-dashed border-[#b8aa9a] px-3 py-10 text-center text-xs text-[#958779]">
                    아직 작성한 일기가 없습니다.
                  </div>
                ) : (
                  sortedDiaries.map((diary) => {
                    const diaryMood = moods.find(
                      (item) => item.value === diary.mood,
                    );

                    return (
                      <button
                        key={diary.id}
                        type="button"
                        onClick={() => selectDiary(diary)}
                        className={`w-full border-2 border-[#6b5d50] p-3 text-left transition hover:-translate-y-0.5 ${
                          diary.date === selectedDate
                            ? "bg-[#d8cbe3]"
                            : "bg-white"
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#897969]">
                            {diary.date}
                          </span>

                          <span>
                            {diary.isPrivate ? "🔒" : "🌿"}
                          </span>
                        </div>

                        <div className="flex items-start gap-2">
                          <span>{diaryMood?.emoji}</span>

                          <strong className="min-w-0 flex-1 truncate text-sm">
                            {diary.title}
                          </strong>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}