import React from 'react'

export default function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="text-2xl font-bold text-slate-800 border-b-4 border-black inline-block mb-6 pb-1">
      {title}
    </h2>
  )
}
