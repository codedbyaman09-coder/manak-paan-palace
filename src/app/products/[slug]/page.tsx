import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductDetailPage from '@/components/products/ProductDetailPage';
import WhatsAppFloat from '@/components/WhatsAppFloat';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params;
  return (
    <>
      <Header />
      <main>
        <ProductDetailPage slug={slug} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}