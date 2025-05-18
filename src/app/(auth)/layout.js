import "bootstrap/dist/css/bootstrap.min.css";
import '../globals.css'
import Footer from "components/footer/footer";
import Header from "components/header/header";
import './auth.css'
import { Bounce, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import AuthProvider from "app/providers/authProvider";

export const metadata = {
  icons: {
    icon: "./images/bag-shopping-solid.svg",
  },
};

export default function RootLayout({ children }) {
 return (
   <html lang="en">
     <body
       className="text-center text-bg-dark auth-pages"
       style={{
         height: "100vh",
         display: "grid",
         gridTemplateRows: "auto 1fr auto",
         alignItems: "center",
       }}
     >
       <AuthProvider>
         {children}
         <Footer />
         <ToastContainer
           position="top-right"
           autoClose={5000}
           hideProgressBar={false}
           newestOnTop={false}
           closeOnClick={false}
           rtl={false}
           pauseOnFocusLoss
           draggable
           pauseOnHover
           theme="light"
           transition={Bounce}
         />
       </AuthProvider>
     </body>
   </html>
 );
}
