import type { Metadata } from 'next';
// @ts-ignore - Next.js provides CSS side-effect import declarations through its generated types.
import './style.css';

export const metadata: Metadata = {
    title: 'Margaa Show | Seenaa, Yaada fi Imala Jireenyaa',
    description:
        'Sagantaa marii fi gaaffii fi deebii Afaan Oromootiin seenaa namaa, muuxannoo, aadaa, hawaasummaa fi dhimmoota yeroo qulqullinaan dhiyeessu.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="om" className="dark scroll-smooth">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,600;0,700;1,400&family=Commissioner:wght@400;500;600;700&family=Spline+Sans+Mono:wght@400;500&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
