export default function ApplicationDetailPage({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1>Application {params.id}</h1>
    </div>
  )
}
