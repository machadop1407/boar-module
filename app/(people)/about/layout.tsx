export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <p style={{ color: "coral" }}> This is part of the about route group</p>
      {children}
    </div>
  );
}
