export default function Notice({ children }) {
  if (!children) return null;
  return <p className="error-banner" role="alert">{children}</p>;
}
