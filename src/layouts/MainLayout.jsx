import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SmoothScroll from '../components/common/SmoothScroll';

export default function MainLayout({ children }) {
  return (
    <SmoothScroll>
      <div>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
