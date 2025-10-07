export default async function UserPage({
  params,
}: {
  params: Promise<{ userName: string }>;
}) {
  const { userName } = await params;

  return <div> Hello, my name is {userName}</div>;
}
