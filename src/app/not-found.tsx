import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (<div className="shell py-24"><h1 className="h1">Page not found</h1><p className="lede mt-4">That route does not exist.</p><Link href="/" className="btn btn-primary mt-8">Back home</Link></div>);
}
