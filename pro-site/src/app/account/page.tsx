export default function Account() {
  return (
    <main className="mx-auto max-w-3xl p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Hesap Ayarları</h1>
      <form method="post" action="/api/account/delete">
        <input type="hidden" name="userId" value="REPLACE_ME" />
        <button className="px-4 py-2 rounded bg-red-600 text-white">Hesabı Sil</button>
      </form>
    </main>
  )
}
