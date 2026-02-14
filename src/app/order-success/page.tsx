import Header from '@/components/Header';
import Footer from '@/components/Footer';
import OrderSuccessPage from '@/components/order/OrderSuccessPage';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function OrderSuccess() {
  return (
    <>
      <Header />
      <main>
        <OrderSuccessPage />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}