'use client';

import { useState } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { useTestimonials, useSubmitTestimonial } from '@/lib/testimonial-api';
import { toast } from 'sonner';
import './reviews.css';

export default function TestimonialsPage() {
  const { data: session, status } = useSession();
  const reviews = useTestimonials();
  const submit = useSubmitTestimonial();
  const [filter, setFilter] = useState('All voices');
  const [form, setForm] = useState({ name: '', role: 'Film Lover', feedback: '' });
  const roles = ['All voices', 'Film Lover', 'Casual Viewer', 'Film Critic'];
  const visible = (reviews.data || []).filter(review => filter === 'All voices' || review.role === filter || (filter === 'Film Lover' && review.role === 'Cinephile') || (filter === 'Film Critic' && review.role === 'Movie Critic'));

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!session?.user) { signIn(); return; }
    try {
      await submit.mutateAsync({ ...form, name: form.name.trim() || session.user.name || '', feedback: form.feedback.trim() });
      toast.success('Thank you for sharing your review.');
      setForm({ name: '', role: 'Film Lover', feedback: '' });
    } catch { toast.error('Your review couldn’t be submitted. Please try again.'); }
  }

  return (
    <main className="reviews-page">
      <header className="reviews-header">
        <p className="reviews-kicker">The community notebook</p>
        <div className="reviews-heading"><h1>For the love<br /><em>of finding films.</em></h1><div><p>How does MovieQuest fit into your movie nights? Read experiences from fellow viewers, or leave a note of your own.</p><a href="#write-review">Share your experience ↗</a></div></div>
      </header>
      <div className="reviews-layout">
        <section aria-label="Community reviews" className="reviews-feed">
          <div className="reviews-filter" role="group" aria-label="Filter reviews by perspective">{roles.map(role => <button key={role} type="button" aria-pressed={filter === role} onClick={() => setFilter(role)}>{role}</button>)}</div>
          <p className="reviews-count" aria-live="polite">{reviews.isLoading ? 'Loading community notes…' : `${visible.length} ${visible.length === 1 ? 'review' : 'reviews'}`}</p>
          {reviews.isError ? <div className="reviews-empty"><h2>Reviews couldn’t load.</h2><button onClick={() => reviews.refetch()}>Try again ↗</button></div> : reviews.isLoading ? <div className="reviews-placeholder animate-pulse" aria-label="Loading reviews" /> : visible.length === 0 ? <div className="reviews-empty"><span aria-hidden="true">“</span><h2>A space for your perspective.</h2><p>{filter === 'All voices' ? 'No community reviews yet. Tell us what works, what could be better, and what keeps you exploring.' : 'No reviews from this perspective yet. Try another filter or share your own experience.'}</p><a href="#write-review">Write the first note ↗</a></div> : visible.map((review, index) => <article className="review-note" key={review.id || index}><blockquote>{review.feedback}</blockquote><footer><span className="review-initial" aria-hidden="true">{review.name.charAt(0).toUpperCase()}</span><div><h2>{review.name}</h2><p>{review.role}</p></div></footer></article>)}
        </section>
        <aside id="write-review" className="review-compose">
          <p className="reviews-kicker">Your voice belongs here</p><h2>Leave a note.</h2><p>What’s working? What’s missing? Share an honest review of your experience with MovieQuest.</p>
          {status === 'loading' ? <p role="status">Checking sign-in…</p> : session?.user ? <form onSubmit={handleSubmit}>
            <label htmlFor="review-name">Your name</label><input id="review-name" minLength={2} maxLength={50} required value={form.name || session.user.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} />
            <label htmlFor="review-role">Your perspective</label><select id="review-role" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>{['Film Lover', 'Casual Viewer', 'Film Critic', 'Cinephile', 'Film Student', 'Director / Filmmaker'].map(role => <option key={role}>{role}</option>)}</select>
            <label htmlFor="review-feedback">Your experience</label><textarea id="review-feedback" required minLength={5} maxLength={500} rows={6} placeholder="Tell us about your experience…" value={form.feedback} onChange={e => setForm({ ...form, feedback: e.target.value })} /><span className="review-character-count">{form.feedback.length} / 500</span>
            <button disabled={submit.isPending} type="submit">{submit.isPending ? 'Publishing…' : 'Publish review ↗'}</button>
          </form> : <div className="review-signin"><p>Sign in to share your review with the community.</p><button onClick={() => signIn()}>Sign in to write a review ↗</button></div>}
        </aside>
      </div>
    </main>
  );
}
