export default function Page({ params }: { params: { id: string } }) {
  return <div>Pokemon Page {params.id}</div>;
}
