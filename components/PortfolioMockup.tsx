'use client'
import React from 'react'

function Button({children, variant='solid', ...props}: any){
  const base = 'inline-flex items-center justify-center font-medium transition-shadow focus:outline-none'
  const styles: any = { solid: 'px-6 py-3 bg-black text-white rounded-lg shadow', ghost: 'px-4 py-2 border border-gray-200 rounded-lg' }
  return <button className={`${base} ${styles[variant]}`} {...props}>{children}</button>
}

export default function PortfolioMockup(){
  return (
    <div className="min-h-screen bg-bg text-primary dark:text-primary dark:bg-black">
      <header className="min-h-screen flex flex-col justify-center items-start gap-6 px-6 md:px-20 lg:px-32">
        <p className="text-sm uppercase tracking-wider text-accent">Hi, I’m Indu — Software Engineer</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight">I build scalable, modern web apps and AI-powered tools for global teams.</h1>
        <p className="mt-4 text-lg text-muted max-w-2xl">Fast delivery, clear communication, and production-ready code — from MVP to scale.</p>
        <div className="mt-6 flex gap-4">
          <Button>Book a Free Consultation</Button>
          <Button variant="ghost">See Portfolio</Button>
        </div>
      </header>

      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-32">
          <h2 className="text-3xl font-semibold text-center mb-8">Services</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="p-6 rounded-xl shadow-sm bg-white"> <h3 className="font-semibold">Web Development</h3><p className="text-sm text-muted mt-2">Next.js, React, Node.js, Shopify</p></div>
            <div className="p-6 rounded-xl shadow-sm bg-white"> <h3 className="font-semibold">AI & Automation</h3><p className="text-sm text-muted mt-2">LLM integrations, RAG</p></div>
            <div className="p-6 rounded-xl shadow-sm bg-white"> <h3 className="font-semibold">Cloud & DevOps</h3><p className="text-sm text-muted mt-2">AWS, Docker, CI/CD</p></div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-32">
          <h2 className="text-3xl font-semibold text-center mb-8">Portfolio</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <article className="group rounded-2xl overflow-hidden shadow-lg bg-white">
              <div className="h-44 bg-gray-50 flex items-center justify-center">E-commerce</div>
              <div className="p-6">
                <h3 className="text-lg font-semibold">Shopify Custom Variant Logic</h3>
                <p className="text-sm text-muted mt-2">Advanced PDP integrations and dynamic swatches</p>
              </div>
            </article>
            <article className="group rounded-2xl overflow-hidden shadow-lg bg-white">
              <div className="h-44 bg-gray-50 flex items-center justify-center">AI</div>
              <div className="p-6">
                <h3 className="text-lg font-semibold">AI Automation Pipeline</h3>
                <p className="text-sm text-muted mt-2">RAG + LLM orchestration for customer support</p>
              </div>
            </article>
            <article className="group rounded-2xl overflow-hidden shadow-lg bg-white">
              <div className="h-44 bg-gray-50 flex items-center justify-center">SaaS</div>
              <div className="p-6">
                <h3 className="text-lg font-semibold">SaaS Dashboard (Next.js)</h3>
                <p className="text-sm text-muted mt-2">Role-based analytics, real-time charts</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <footer className="w-full py-12 text-sm text-muted text-center">© {new Date().getFullYear()} Indu Thakur — Remote Software Engineer</footer>
    </div>
  )
}
