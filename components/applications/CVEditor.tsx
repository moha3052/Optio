'use client'

interface CVEditorProps {
  content: string
  onChange: (value: string) => void
}

export default function CVEditor({ content, onChange }: CVEditorProps) {
  return (
    <div>
      {/* TODO: CV editor */}
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border p-3"
        rows={20}
      />
    </div>
  )
}
