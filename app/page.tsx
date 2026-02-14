// "use client"

// import { useEffect, useState } from "react"
// import { supabase } from "@/lib/supabaseClient"

// export default function Home() {
//   const [user, setUser] = useState<any>(null)
//   const [bookmarks, setBookmarks] = useState<any[]>([])
//   const [title, setTitle] = useState("")
//   const [url, setUrl] = useState("")

//   useEffect(() => {
//     getUser()
//   }, [])

//   async function getUser() {
//     const { data } = await supabase.auth.getUser()
//     if (data.user) {
//       setUser(data.user)
//       fetchBookmarks()
//     }
//   }

//   async function login() {
//     await supabase.auth.signInWithOAuth({
//       provider: "google",
//     })
//   }

//   async function logout() {
//     await supabase.auth.signOut()
//     setUser(null)
//   }

//   async function fetchBookmarks() {
//     const { data } = await supabase
//       .from("bookmarks")
//       .select("*")
//       .order("created_at", { ascending: false })

//     if (data) setBookmarks(data)
//   }

//   async function addBookmark() {
//     if (!title || !url) return

//     await supabase.from("bookmarks").insert([
//       {
//         title,
//         url,
//         user_id: user.id,
//       },
//     ])

//     setTitle("")
//     setUrl("")
//   }

//   async function deleteBookmark(id: string) {
//     await supabase.from("bookmarks").delete().eq("id", id)
//   }

//   // 🔥 REALTIME
//   useEffect(() => {
//     if (!user) return

//     const channel = supabase
//       .channel("bookmarks-changes")
//       .on(
//         "postgres_changes",
//         { event: "*", schema: "public", table: "bookmarks" },
//         () => {
//           fetchBookmarks()
//         }
//       )
//       .subscribe()

//     return () => {
//       supabase.removeChannel(channel)
//     }
//   }, [user])

//   if (!user)
//     return (
//       <div style={{ padding: 40 }}>
//         <h2>Smart Bookmark App</h2>
//         <button onClick={login}>Login with Google</button>
//       </div>
//     )

//   return (
//     <div style={{ padding: 40 }}>
//       <h2>Welcome {user.email}</h2>
//       <button onClick={logout}>Logout</button>

//       <hr />

//       <h3>Add Bookmark</h3>
//       <input
//         placeholder="Title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />
//       <input
//         placeholder="URL"
//         value={url}
//         onChange={(e) => setUrl(e.target.value)}
//       />
//       <button onClick={addBookmark}>Add</button>

//       <hr />

//       <h3>Your Bookmarks</h3>
//       {bookmarks.map((b) => (
//         <div key={b.id}>
//           <a href={b.url} target="_blank">
//             {b.title}
//           </a>
//           <button onClick={() => deleteBookmark(b.id)}>Delete</button>
//         </div>
//       ))}
//     </div>
//   )
// }











'use client'

import { supabase } from "@/lib/supabaseClient"

//import { supabase } from '@/lib/supabase'

export default function Home() {
const signIn = async () => {
  await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${location.origin}/dashboard`,
    },
  })
}


  return (
    <div className="flex h-screen items-center justify-center">
      <button
        onClick={signIn}
        className="bg-black text-white px-6 py-3 rounded"
      >
        Sign in with Google
      </button>
    </div>
  )
}
