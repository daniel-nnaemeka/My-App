import'./globals.css';
import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
export default function RootLayout({ children }) {
  return (
    <html lang = "en">
      <body>
        <Topbar />
        <Navbar />
        {children}
      </body>
      </html>
  )
}
