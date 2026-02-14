'use client'

import { supabase } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'


export default function Dashboard() {
  const [bookmarks, setBookmarks] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')

 useEffect(() => {
  fetchBookmarks()

  const channel = supabase
    .channel('realtime')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'bookmarks',
      },
      () => {
        fetchBookmarks()
      }
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}, [])


 const fetchBookmarks = async () => {
  const user = (await supabase.auth.getUser()).data.user
  if (!user) return

  const { data, error } = await supabase
    .from('bookmarks')
    .select('*')
    .eq('user_id', user.id)

  if (!error) {
    setBookmarks(data || [])
  }
}


const addBookmark = async () => {
  if (!title || !url) return

  const user = (await supabase.auth.getUser()).data.user
  if (!user) return

  await supabase.from('bookmarks').insert([
    {
      title,
      url,
      user_id: user.id,
    },
  ])

  setTitle('')
  setUrl('')
}

  const deleteBookmark = async (id: string) => {
    await supabase.from('bookmarks').delete().eq('id', id)
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">My Bookmarks</h1>

      <div className="flex gap-2 mb-6">
        <input
          className="border p-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="border p-2"
          placeholder="URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          onClick={addBookmark}
          className="bg-blue-500 text-white px-4 py-2"
        >
          Add
        </button>
      </div>

      {bookmarks.map((b) => (
        <div key={b.id} className="flex justify-between mb-2 border p-2">
          <a href={b.url} target="_blank" className="text-blue-600">
            {b.title}
          </a>
          <button
            onClick={() => deleteBookmark(b.id)}
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}
