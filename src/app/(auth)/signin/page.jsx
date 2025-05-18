import Header from "components/header/header";
import SignInform from "./signInform";

export const metadata = {
  title: 'Signin page',
  description: 'description for Signin page',

}
const Page = () => {
  return (
    <div>
      <Header isSignIn={true} />
      <main className="px-3">
        <SignInform/>
      </main>
    </div>
  );
}

export default Page;
