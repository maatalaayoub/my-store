import './globals.css';

export const metadata = {
    title: 'My Store',
    description: 'Your trusted destination for quality products and exceptional service',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
