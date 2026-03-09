import '../css/main.css';
import WhatsAppButton from '../components/WhatsAppButton';

export default function MyApp({ Component, pageProps }) {
    return (
        <>
            <Component {...pageProps} />
            <WhatsAppButton />
        </>
    );
}
