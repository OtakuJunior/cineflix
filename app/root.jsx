import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "./app.css";

export const links = () => [
  { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap" },
  { rel: "icon", href: "/favicon.ico" },
];

export function Layout({ children }) {
    return (
        <html lang="fr">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <Meta />
                <Links />
            </head>
            <body className="text-gray-900 dark:text-gray-100">
                <header className="fixed top-0 left-0 right-0 h-16 border-b bg-white dark:bg-gray-900 z-50">
                <div className="container mx-auto h-full flex items-center px-4">
                    <a href="/" className="text-4xl font-bold tracking-tight text-red-600 dark:text-red-400 uppercase" style={{ fontFamily: 'Roboto' }}>
                        CINEFLIX
                    </a>
                </div>
                </header>
                {children}
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
}

export default function App() {
  return <Outlet />;
}



