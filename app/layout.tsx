// @ts-expect-error CSS is handled by the framework bundler.
import './style.css';
export const metadata = {
    title: 'Margaa Show | Seenaa, Yaada fi Imala Jireenyaa', description: 'Sagantaa marii fi gaaffii fi deebii Afaan Oromoo.'
};
export default function Layout({ children }: { children: React.ReactNode }) {
    return <html lang="om">
        <body>{children}
        </body>
    </html>
}
