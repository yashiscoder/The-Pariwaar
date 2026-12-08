export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="empty card">
      <h2>{title}</h2>
      <p className="mu">This module is built in a later phase.</p>
    </div>
  );
}
