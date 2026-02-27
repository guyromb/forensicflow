import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">ForensicFlow</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop manually reviewing 3 years of statements takes 40+ hours</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Family law attorneys handling high-asset divorces and high-net-worth individuals in adversarial divorce proceedings who win cases through superior evidence</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Family law attorneys handling high-asset divorces and high-net-worth individuals in adversarial divorce proceedings</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Manually reviewing 3 years of statements takes 40+ hours</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Multi-format ingestion engine with OCR fallback: Server-side processing of PDF bank statements, CSV exports, and brokerage reports using AWS Textract + Tesseract for scanned documents</h3><p className="text-slate-400 text-sm">Streamline your workflow with multi-format ingestion engine with ocr fallback: server-side processing of pdf bank statements, csv exports, and brokerage reports using aws textract + tesseract for scanned documents.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Concealment pattern detection algorithm: Server-side analysis flags structuring (just under $10k), round-number transfers, off-hours transactions, and shell company markers using rule-based + GPT-4 classification</h3><p className="text-slate-400 text-sm">Streamline your workflow with concealment pattern detection algorithm: server-side analysis flags structuring (just under $10k), round-number transfers, off-hours transactions, and shell company markers using rule-based + gpt-4 classification.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Cross-account reconciliation engine: Server calculates running balances and flags discrepancies between stated balances and transaction sums, detecting unrecorded withdrawals or deposits</h3><p className="text-slate-400 text-sm">Streamline your workflow with cross-account reconciliation engine: server calculates running balances and flags discrepancies between stated balances and transaction sums, detecting unrecorded withdrawals or deposits.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">ForensicFlow</h2><p className="text-slate-300 mb-6">AI document forensic tool that analyzes bank and brokerage statements to detect concealed assets, suspicious transfer pa</p></div></section>
    </main>
  );
}
