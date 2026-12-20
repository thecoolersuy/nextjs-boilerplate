export default function ExampleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="example-layout-header border p-3">Example Header</div>
      {children}
      <div className="example-layout-footer border p-3">Example Footer</div>
    </section>
  );
}
