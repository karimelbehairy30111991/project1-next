

import Header from 'components/header/header';
import UpdateProductForm from './updateProductForm';


function Page({ params }) {
  return (
    <div>
      <Header isAdminPage={false} />
      <main className="px-3">
       <UpdateProductForm productId={params.id} />
      </main>
    </div>
  );
}

export default Page
