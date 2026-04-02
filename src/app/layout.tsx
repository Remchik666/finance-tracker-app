
import "./globals.css";
import Providers from "@/components/Providers"; 
import { Toaster } from "react-hot-toast";


export default function RootLayout({ children }: {children: React.ReactNode}) {
  return (
    <html>
      <body>
        <Providers>
          {children}
          <Toaster position="top-right"/>
        </Providers>
      </body>
    </html>
  );
}
