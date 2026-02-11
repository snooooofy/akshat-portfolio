export default function Home(){
  return (
    <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Akshat Sengar — AI Full Stack Developer</title>
    </head>
    <body>
      <main style={{fontFamily:'Inter,system-ui,Arial',maxWidth:900,margin:'24px auto',padding:'24px'}}>
        <header>
          <h1 style={{margin:0,fontSize:32}}>Akshat Sengar</h1>
          <p style={{margin:'6px 0',color:'#444'}}>AI Full Stack Developer — Next.js</p>
        </header>
        <section style={{marginTop:24}}>
          <h2 style={{fontSize:18,marginBottom:8}}>About</h2>
          <p style={{margin:0,color:'#222'}}>I build production-ready AI-driven web applications with modern stacks (Next.js, Node, vector search). I focus on simple, reliable UX and developer-first architecture.</p>
        </section>
        <section style={{marginTop:24}}>
          <h2 style={{fontSize:18,marginBottom:8}}>Skills</h2>
          <ul style={{marginTop:0,color:'#222'}}>
            <li>Next.js · React · Node.js</li>
            <li>LLMs, RAG, Fine-tuning</li>
            <li>Postgres · Prisma · Kubernetes</li>
          </ul>
        </section>
        <section style={{marginTop:24}}>
          <h2 style={{fontSize:18,marginBottom:8}}>Demo</h2>
          <article style={{background:'#fff',border:'1px solid #000',padding:12}}>
            <h3 style={{margin:'4px 0'}}>AI Full Stack Demo (Next.js)</h3>
            <p style={{margin:'4px 0',color:'#222'}}>A concise demo showcasing an LLM-integrated Next.js app with RAG and a simple admin dashboard. Built for quick iteration and production readiness.</p>
          </article>
        </section>
        <section style={{marginTop:24}}>
          <h2 style={{fontSize:18,marginBottom:8}}>Contact</h2>
          <p><a href="mailto:metaaksh@gmail.com">metaaksh@gmail.com</a></p>
        </section>
        <footer style={{marginTop:40,color:'#666',fontSize:12}}>Simple black & white portfolio — mobile friendly.</footer>
      </main>
    </body>
    </html>
  )
}
