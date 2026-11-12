export default function Container({ className = "", children }) {
    return (
        <div className={`mx-auto w-full max-w-300 px-8 ${className}`}>
            {children}
        </div>
    );
}
