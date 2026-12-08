import type { ReactNode } from "react";
import MotionRoot from "./MotionRoot";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionRoot>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </MotionRoot>
  );
}
