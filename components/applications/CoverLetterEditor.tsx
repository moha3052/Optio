'use client'

interface CoverLetterEditorProps {
  content: string
  onChange: (value: string) => void
}

export default function CoverLetterEditor({ content, onChange }: CoverLetterEditorProps) {
  return (
    <div>
      {/* TODO: Cover letter editor */}
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border p-3"
        rows={15}
      />
    </div>
  )
}
