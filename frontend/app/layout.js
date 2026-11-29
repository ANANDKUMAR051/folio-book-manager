import "./globals.css";
export const metadata = {
    title: "Folio | Your reading space",
    description: "A quiet home for your books"
};
export default function Layout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
