import Footer from "components/footer/footer";
import Header from "components/header/header";
import RegisterForm from "./registerForm";

export const metadata = {
  title: "Register page",
  description: "description for Register page",
};
const Page = () => {
  return (
    <div>
      <Header isRegister={true} />
      <main className="px-3">
        <RegisterForm/>
      </main>
    </div>
  );
};

export default Page;
