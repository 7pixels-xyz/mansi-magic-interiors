import Header from '../components/Header';
import Footer from '../components/Footer';
import WorkGallery from '../components/WorkGallery';

export const metadata = {
    title: 'Our Work | Magical Interiors by Mansi Pawar',
    description: 'A curated selection of our finest residential, commercial, and hospitality interior design projects.',
};

export default function WorkPage() {
    return (
        <main>
            <Header />
            <WorkGallery />
            <Footer />
        </main>
    );
}
