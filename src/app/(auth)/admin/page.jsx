
import Header from 'components/header/header';
import ProductForm from './productForm';


function Page() {
  return (
    <div>
      <Header isAdminPage={true} />
      <main className="px-3">
        <ProductForm />
      </main>
    </div>
  );
}

export default Page
