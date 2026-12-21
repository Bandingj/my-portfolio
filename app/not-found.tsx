import Link from "next/link";

export default function NotFound() {
  return <div className="shell page-section"><h1>Page not found</h1><p>The page may have moved. You can continue from the homepage.</p><Link className="button primary" href="/">Back to homepage</Link></div>;
}
