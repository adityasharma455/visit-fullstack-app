// Shared UI pieces so every screen looks the same.
// Pure presentation: no hooks, no data loading, no business logic.
import { useNavigate } from "react-router-dom";

/* ---------- Layout ---------- */

// Soft gradient background used by every app screen
export function PageShell({ children, maxWidth = "max-w-5xl" }) {
    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-100">
            <div className={`${maxWidth} mx-auto px-4 sm:px-6 py-6 sm:py-10`}>
                {children}
            </div>
        </div>
    );
}

// Sticky-feeling top bar: back button, title/subtitle, optional actions on the right
export function TopBar({ title, subtitle, backTo, backLabel = "Home", actions }) {
    const navigate = useNavigate();
    return (
        <div className="mb-8">
            {backTo && (
                <button
                    type="button"
                    onClick={() => navigate(backTo)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-blue-700 transition mb-4"
                >
                    <span aria-hidden="true">←</span> {backLabel}
                </button>
            )}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                        {title}
                    </h1>
                    {subtitle && <p className="text-gray-500 mt-1">{subtitle}</p>}
                </div>
                {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
            </div>
        </div>
    );
}

// White rounded card
export function Card({ children, className = "" }) {
    return (
        <div className={`bg-white/90 backdrop-blur rounded-3xl shadow-sm ring-1 ring-gray-900/5 ${className}`}>
            {children}
        </div>
    );
}

/* ---------- Form ---------- */

const fieldBase =
    "w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15";

// Label + input/textarea + optional hint
export function Field({ id, label, required, optional, hint, children }) {
    return (
        <div>
            <label htmlFor={id} className="flex items-center gap-1 text-sm font-semibold text-gray-700 mb-2">
                {label}
                {required && <span className="text-red-500" aria-hidden="true">*</span>}
                {optional && <span className="font-normal text-gray-400">(optional)</span>}
            </label>
            {children}
            {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
        </div>
    );
}

export function TextInput({ className = "", ...props }) {
    return <input {...props} className={`${fieldBase} ${className}`} />;
}

export function TextArea({ className = "", ...props }) {
    return <textarea {...props} className={`${fieldBase} resize-none leading-6 ${className}`} />;
}

/* ---------- Buttons ---------- */

export function PrimaryButton({ children, className = "", ...props }) {
    return (
        <button
            type="button"
            {...props}
            className={`inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-3 font-semibold text-white shadow-md shadow-blue-600/20 transition hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${className}`}
        >
            {children}
        </button>
    );
}

export function SecondaryButton({ children, className = "", ...props }) {
    return (
        <button
            type="button"
            {...props}
            className={`inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-gray-700 ring-1 ring-gray-200 transition hover:bg-gray-50 hover:ring-gray-300 ${className}`}
        >
            {children}
        </button>
    );
}

// Small spinner for loading buttons
export function Spinner({ className = "w-4 h-4" }) {
    return (
        <span
            className={`${className} inline-block rounded-full border-2 border-current border-r-transparent animate-spin`}
            aria-hidden="true"
        />
    );
}

/* ---------- Feedback ---------- */

export function Alert({ type = "error", children }) {
    const styles = {
        error: "bg-red-50 text-red-700 ring-red-200",
        success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
        warning: "bg-amber-50 text-amber-800 ring-amber-200",
    };
    const icons = { error: "⚠️", success: "✅", warning: "⏳" };
    return (
        <div role={type === "error" ? "alert" : "status"} className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm ring-1 ${styles[type]}`}>
            <span aria-hidden="true">{icons[type]}</span>
            <span>{children}</span>
        </div>
    );
}

// Friendly empty state with optional action
export function EmptyState({ icon, title, text, actionLabel, onAction }) {
    return (
        <Card className="p-10 sm:p-14 text-center">
            <div className="text-5xl mb-4" aria-hidden="true">{icon}</div>
            <h2 className="text-xl font-bold text-gray-800">{title}</h2>
            {text && <p className="text-gray-500 mt-2 max-w-sm mx-auto">{text}</p>}
            {actionLabel && (
                <PrimaryButton onClick={onAction} className="mt-6">
                    {actionLabel}
                </PrimaryButton>
            )}
        </Card>
    );
}

// Grey placeholder cards shown while a list is loading
export function SkeletonGrid({ count = 6 }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: count }).map((_, i) => (
                <Card key={i} className="p-5 animate-pulse">
                    <div className="h-5 w-2/3 bg-gray-200 rounded mb-4" />
                    <div className="h-3 w-full bg-gray-100 rounded mb-2" />
                    <div className="h-3 w-5/6 bg-gray-100 rounded mb-2" />
                    <div className="h-3 w-1/2 bg-gray-100 rounded mb-6" />
                    <div className="h-3 w-1/3 bg-gray-200 rounded" />
                </Card>
            ))}
        </div>
    );
}

// Sync badge for notes/visits (accepts "Pending" or "PENDING")
export function SyncBadge({ status }) {
    const synced = status?.toUpperCase() === "SYNCED";
    return (
        <span
            className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${
                synced ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
            }`}
        >
            <span className={`w-1.5 h-1.5 rounded-full ${synced ? "bg-emerald-500" : "bg-amber-500"}`} />
            {synced ? "Synced" : "Not synced"}
        </span>
    );
}

// Search box with icon
export function SearchBox({ value, onChange, placeholder }) {
    return (
        <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true">🔍</span>
            <input
                type="search"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                aria-label={placeholder}
                className="w-full rounded-2xl bg-white pl-11 pr-4 py-3.5 shadow-sm ring-1 ring-gray-900/5 outline-none transition focus:ring-4 focus:ring-blue-500/20"
            />
        </div>
    );
}

/* ---------- Auth layout (Login / Sign Up) ---------- */

// Split screen on large screens: brand panel on the left, form on the right.
// On phones only the form shows, with the logo on top.
export function AuthLayout({ title, subtitle, children, footer }) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50">
            {/* Brand panel (desktop only) */}
            <div className="hidden lg:flex relative overflow-hidden flex-col justify-between p-12 bg-linear-to-br from-blue-600 via-indigo-600 to-purple-700 text-white">
                <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10" />
                <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-white/10" />

                <div className="relative flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center text-xl font-bold">N</div>
                    <span className="text-xl font-bold">Notes & Visits</span>
                </div>

                <div className="relative">
                    <h2 className="text-4xl font-extrabold leading-tight">
                        Your notes and customer visits,<br />in one place.
                    </h2>
                    <ul className="mt-8 space-y-4 text-blue-50">
                        <li className="flex items-center gap-3"><span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">📝</span> Capture ideas in seconds</li>
                        <li className="flex items-center gap-3"><span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">🤝</span> Record every customer meeting</li>
                        <li className="flex items-center gap-3"><span className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">📶</span> Works offline, syncs when you're back</li>
                    </ul>
                </div>

                <p className="relative text-sm text-blue-100">Offline-first · Installable app</p>
            </div>

            {/* Form side */}
            <div className="flex items-center justify-center px-5 py-10 sm:px-8">
                <div className="w-full max-w-md">
                    {/* Logo for phones/tablets */}
                    <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center text-lg font-bold shadow-md">N</div>
                        <span className="text-lg font-bold text-gray-800">Notes & Visits</span>
                    </div>

                    <div className="bg-white rounded-3xl shadow-xl shadow-indigo-900/5 ring-1 ring-gray-900/5 p-6 sm:p-8">
                        <div className="mb-8">
                            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">{title}</h1>
                            {subtitle && <p className="text-gray-500 mt-2">{subtitle}</p>}
                        </div>
                        {children}
                    </div>

                    {footer && <div className="text-center text-sm text-gray-600 mt-6">{footer}</div>}
                </div>
            </div>
        </div>
    );
}
