import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [caption, setCaption] = useState('')
  const [image, setImage] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const loadPosts = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/posts')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load posts')
      }

      setPosts(data.posts || [])
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!caption.trim()) {
      setMessage('Please enter a caption first.')
      return
    }

    if (!image) {
      setMessage('Please choose an image to upload.')
      return
    }

    const formData = new FormData()
    formData.append('caption', caption)
    formData.append('image', image)

    try {
      setLoading(true)
      const response = await fetch('/api/create-post', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Post upload failed')
      }

      setMessage('Post created successfully!')
      setCaption('')
      setImage(null)
      event.target.reset()
      loadPosts()
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="eyebrow">Simple React Frontend</p>
        <h1>Create and view posts</h1>
        <p className="subtitle">This basic screen connects to your backend and lets you upload a new post.</p>
      </header>

      <form className="card form-card" onSubmit={handleSubmit}>
        <label htmlFor="caption">Caption</label>
        <input
          id="caption"
          type="text"
          placeholder="Write a short caption"
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
        />

        <label htmlFor="image">Image</label>
        <input
          id="image"
          type="file"
          accept="image/*"
          onChange={(event) => setImage(event.target.files[0])}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Uploading...' : 'Create Post'}
        </button>
      </form>

      {message && <p className="status">{message}</p>}

      <section className="card">
        <div className="section-heading">
          <h2>Latest posts</h2>
          <span>{posts.length} items</span>
        </div>

        {loading && posts.length === 0 ? (
          <p>Loading posts...</p>
        ) : posts.length === 0 ? (
          <p>No posts yet. Create the first one above.</p>
        ) : (
          <div className="post-list">
            {posts.map((post) => (
              <article key={post._id} className="post-card">
                {post.image && <img src={post.image} alt={post.caption || 'Post image'} />}
                <p>{post.caption || 'No caption provided'}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default App
