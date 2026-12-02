// The v2 shell (2 Dec 2026 reposition). Standalone like /v1: brings its own header and
// footer; v2.css suppresses the root layout's chrome on /v2 only.
import "./v2.css";
import { V2Header, V2Footer } from "@/components/v2/chrome";

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="kx2">
      <V2Header />
      {children}
      <V2Footer />
    </div>
  );
}
