import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductsPage from '@/components/products/ProductsPage';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function Products() {
  return (
    <>
      <Header />
      <main>
        <ProductsPage />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}