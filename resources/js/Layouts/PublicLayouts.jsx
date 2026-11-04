import { Link } from 'inertiajs/react';
export default function PublicLayouts({children}) {
    return (
        <div>
            <header>
                <nav>
                    <Link href="/">Home</Link>
                    <Link href="/about">About</Link>
                </nav>
            </header>
            <main>{children}</main>
            <footer>Footer content</footer>
        </div>
    );
}       