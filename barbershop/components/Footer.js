export default function Footer() {
  return (
    <footer className="w-full border-t border-ink/10 bg-white py-8">
      <div className="mx-auto max-w-7xl px-6 text-center text-xs text-ink/60">
        © {new Date().getFullYear()}BarberShop. All rights reserved.
      </div>
    </footer>
  );
}
