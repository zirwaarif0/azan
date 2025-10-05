

export default function HomePage() {
return (
<main>
<section className="hero">
<div style={{flex:1}}>
<h1>Welcome to My Website</h1>
<p>This is a simple Next.js + TypeScript example.</p>
</div>
<img src="/bussiness7.jpeg" alt="bussiness7" />
</section>


<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
<div className="card">
<h3>Our Mission</h3>
<p>We create modern, clean websites using Next.js.</p>
</div>
<div className="card">
<h3>Our Vision</h3>
<p>Deliver high quality web experiences efficiently.</p>
</div>
</div>
</main>
)
}