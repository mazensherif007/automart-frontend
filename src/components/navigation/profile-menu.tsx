"use client";

export function ProfileMenu() {
    return (
        <button
            type="button"
            className="flex items-center gap-2 rounded-md border-2 border-border bg-card px-3 py-2"
        >
            <div className="grid size-8 place-items-center rounded-full border border-border bg-primary font-black text-black">
                M
            </div>

            <span className="hidden text-sm font-black sm:block">
                Profile
            </span>
        </button>
    );
}