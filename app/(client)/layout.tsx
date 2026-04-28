import { Poppins, Raleway } from "next/font/google";
import { draftMode } from "next/headers";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";
import { VisualEditing } from "next-sanity";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DisableDraftMode from "@/components/DisableDraftMode";
import ChatIcon from "@/components/new/ChatIcon";
import { SanityLive } from "@/sanity/lib/live";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const raleway = Raleway({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-raleway",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isEnabled } = await draftMode();

  return (
    <html lang="es">
      <body className={`${poppins.variable} ${raleway.variable} antialiased`}>
        
        <ClerkProvider>
          {isEnabled && (
            <>
              <DisableDraftMode />
              <VisualEditing />
            </>
          )}

          <Header />
          {children}
          <Footer />

          <ChatIcon />

          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#151515",
                color: "#fff",
                fontWeight: "600",
              },
            }}
          />

          <SanityLive />
        </ClerkProvider>

      </body>
    </html>
  );
}