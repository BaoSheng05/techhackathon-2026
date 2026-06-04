import type { Metadata } from "next";
import Script from "next/script";
import { SiteChrome } from "@/components/SiteChrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProofPath",
  description: "Asia's Trust-and-Proof Career OS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Script id="proofpath-extension-dom-cleanup" strategy="beforeInteractive">
          {`
            (function () {
              var noisyNodes = [
                "video-roll-root-mask"
              ];
              for (var i = 0; i < noisyNodes.length; i += 1) {
                var node = document.getElementById(noisyNodes[i]);
                if (node && node.parentNode) {
                  node.parentNode.removeChild(node);
                }
              }
            })();
          `}
        </Script>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
