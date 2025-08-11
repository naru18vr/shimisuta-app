import { Link, Routes, Route } from "react-router-dom"

function Home() {
  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">しみすた🏋️‍♂️</h1>
      <p>ここがホーム画面（テスト）。</p>
      <nav className="flex gap-4">
        <Link className="text-blue-600 underline" to="/generate">出題</Link>
        <Link className="text-blue-600 underline" to="/answer">回答</Link>
        <Link className="text-blue-600 underline" to="/history">履歴</Link>
        <Link className="text-blue-600 underline" to="/dashboard">親ダッシュ</Link>
      </nav>
    </div>
  )
}

const Page = ({ title }: { title: string }) => (
  <div className="p-8 text-xl">{title}（仮）</div>
)

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate" element={<Page title="出題" />} />
        <Route path="/answer" element={<Page title="回答" />} />
        <Route path="/history" element={<Page title="履歴" />} />
        <Route path="/dashboard" element={<Page title="親ダッシュ" />} />
      </Routes>
    </>
  )
}
